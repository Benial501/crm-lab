import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Picture } from '../components/Picture'
import { Reveal } from '../components/Reveal'
import { VideoFigure } from '../components/VideoFigure'
import { getProject, projects } from '../data/projects'
import { useMeta } from '../hooks/useMeta'
import { useSectionLink } from '../hooks/useSectionLink'
import './ProjectDetail.css'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const goToSection = useSectionLink()
  const navigate = useNavigate()

  useMeta({
    title: project
      ? `${project.brand} — ${project.title} | CRM LAB`
      : 'Progetto non trovato — CRM LAB',
    description: project?.blurb ?? 'Il progetto cercato non esiste.',
    canonical: project ? `https://www.crm-lab.it/progetti/${project.slug}` : undefined,
    robots: project ? 'index,follow' : 'noindex,follow',
    jsonLd: project
      ? [
          {
            '@context': 'https://schema.org',
            '@type': project.kind === 'prodotto' ? 'SoftwareApplication' : 'CreativeWork',
            name: project.brand,
            description: project.blurb,
            url: `https://www.crm-lab.it/progetti/${project.slug}`,
            creator: { '@type': 'Organization', name: 'CRM LAB', url: 'https://www.crm-lab.it/' },
            ...(project.kind === 'prodotto' ? { applicationCategory: 'FinanceApplication', operatingSystem: 'Web' } : {}),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.crm-lab.it/' },
              { '@type': 'ListItem', position: 2, name: 'Progetti', item: 'https://www.crm-lab.it/#progetti' },
              { '@type': 'ListItem', position: 3, name: project.brand, item: `https://www.crm-lab.it/progetti/${project.slug}` },
            ],
          },
        ]
      : undefined,
  })

  if (!project) return <Navigate to="/404" replace />

  const others = projects.filter((p) => p.slug !== project.slug)
  const wide = project.shots.filter((s) => s.ratio !== '9/19')
  const phone = project.shots.find((s) => s.ratio === '9/19')
  // Senza demo né indirizzo pubblico il progetto si vede nel video: il
  // passo successivo, allora, è chiederne uno uguale.
  const status = !project.action
    ? 'Mostrato nel video di presentazione'
    : project.action.external
      ? 'Online al suo indirizzo'
      : 'Navigabile su questo sito'

  return (
    <article className="case band">
      <div className="board">
        <nav className="case__crumbs t-small" aria-label="Percorso">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <a href="/#progetti" onClick={goToSection('/#progetti')}>
            Progetti
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <div className="case__head">
          <div className="case__say">
            <h1 className="case__title">{project.title}</h1>
            <p className="case__label">
              {project.kind === 'concept' ? 'Concept dimostrativo, non commissionato' : 'Prodotto reale in uso'}
            </p>
            <p className="t-lead case__intro">{project.blurb}</p>
            <p className="case__actions">
              {!project.action ? (
                <a href="/#contatti" className="btn" onClick={goToSection('/#contatti')}>
                  Richiedi una soluzione simile
                  <Icon name="arrow" size={16} className="btn__arrow" />
                </a>
              ) : project.action.external ? (
                <a
                  href={project.action.href}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.action.label}
                  <Icon name="arrow" size={16} className="btn__arrow" />
                </a>
              ) : (
                <Link to={project.action.href} className="btn">
                  {project.action.label}
                  <Icon name="arrow" size={16} className="btn__arrow" />
                </Link>
              )}
            </p>
            <p className="case__service-link">
              Servizio collegato: <Link className="link" to={project.serviceHref}>{project.serviceLabel}<Icon name="arrow" size={14} /></Link>
            </p>
          </div>

          {project.video ? (
            <VideoFigure
              video={project.video}
              sizes="(min-width: 1100px) 55vw, 100vw"
              priority
              caption="Video di presentazione del progetto: parte al clic, con audio e controlli."
              className="case__figure case__figure--video"
            />
          ) : (
            <figure className="case__figure">
              <Picture
                base={wide[0].base}
                widths={wide[0].widths}
                alt={wide[0].alt}
                sizes="(min-width: 1100px) 55vw, 100vw"
                loading="eager"
                fetchPriority="high"
                className="case__img"
              />
              <figcaption className="t-small">
                Schermata reale della demo: è la stessa pagina che si apre dal pulsante qui accanto.
              </figcaption>
            </figure>
          )}

          <dl className="case__meta">
            <div>
              <dt>Prodotto</dt>
              <dd>{project.brand}</dd>
            </div>
            <div>
              <dt>Tipo di progetto</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Natura del lavoro</dt>
              <dd>
                {project.kind === 'concept'
                  ? 'Concept dimostrativo, non commissionato'
                  : 'Prodotto realizzato dallo studio'}
              </dd>
            </div>
            <div>
              <dt>Stato</dt>
              <dd>{status}</dd>
            </div>
          </dl>
        </div>

        <div className="case__body">
          <Reveal className="case__block">
            <h2 className="case__h2">A chi si rivolge</h2>
            <p>{project.audience}</p>
          </Reveal>

          <Reveal className="case__block" delay={60}>
            <h2 className="case__h2">L’esigenza</h2>
            <p>{project.need}</p>
          </Reveal>

          <Reveal className="case__block" delay={120}>
            <h2 className="case__h2">La soluzione mostrata</h2>
            <p>{project.solution}</p>
          </Reveal>
        </div>

        <div className={phone ? 'case__screens' : 'case__screens case__screens--even'}>
          {(project.video ? wide : wide.slice(1)).map((shot) => (
            <Reveal key={shot.base} as="figure" className="case__screen">
              <Picture
                base={shot.base}
                widths={shot.widths}
                alt={shot.alt}
                sizes="(min-width: 900px) 48vw, 100vw"
                className="case__img"
              />
              <figcaption className="t-small">{shot.alt}</figcaption>
            </Reveal>
          ))}
          {phone && (
            <Reveal as="figure" className="case__screen case__screen--phone" delay={80}>
              <Picture
                base={phone.base}
                widths={phone.widths}
                alt={phone.alt}
                sizes="(min-width: 900px) 24vw, 60vw"
                className="case__img"
              />
              <figcaption className="t-small">{phone.alt}</figcaption>
            </Reveal>
          )}
        </div>

        <div className="case__columns">
          <Reveal as="section">
            <h2 className="case__h2">
              {project.kind === 'prodotto'
                ? 'Funzionalità'
                : project.action
                  ? 'Cosa puoi provare nella demo'
                  : 'Cosa fa il sito'}
            </h2>
            <ul className="case__list">
              {project.canTry.map((item) => (
                <li key={item}>
                  <Icon name="check" size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="section" delay={80}>
            <h2 className="case__h2">
              {project.kind === 'concept'
                ? 'Cosa serve per utilizzarlo nella tua attività'
                : 'Architettura e scelte tecniche'}
            </h2>
            <ul className="case__list case__list--open">
              {project.toUse.map((item) => (
                <li key={item}>
                  <Icon name="arrow" size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="case__cta">
          <div>
            <p className="t-lead case__cta-text">Vuoi una soluzione simile per la tua attività?</p>
            <p className="case__cta-sub">Partiamo dal problema, non dalla copia del progetto: perimetro e costi vengono definiti nel preventivo.</p>
          </div>
          <div className="case__cta-actions">
            <button
              type="button"
              className="btn"
              onClick={() => navigate('/', { state: { scrollTo: 'contatti', presetTopic: project.slug === 'atelier' ? 'area:ecommerce' : project.slug === 'linea-outdoor' || project.slug === 'casale-aurora' ? 'area:siti-web' : 'area:sistemi-digitali' } })}
            >
              Richiedi un preventivo
              <Icon name="arrow" size={16} className="btn__arrow" />
            </button>
            <Link className="btn btn--ghost" to={project.serviceHref}>Scopri {project.serviceLabel.toLowerCase()}</Link>
          </div>
        </div>

        <section className="case__next" aria-labelledby="altri-progetti">
          <h2 className="case__h2" id="altri-progetti">
            Altri progetti
          </h2>
          <ul>
            {others.map((other) => {
              // Dove c'è il video, la miniatura è la sua copertina: la stessa
              // immagine che il progetto ha in homepage.
              const thumb = other.video
                ? { base: other.video.poster, widths: other.video.posterWidths, alt: other.video.posterAlt }
                : other.shots[0]
              return (
                <li key={other.slug}>
                  <Link to={`/progetti/${other.slug}`}>
                    <Picture
                      base={thumb.base}
                      widths={thumb.widths}
                      alt={thumb.alt}
                      sizes="(min-width: 760px) 44vw, 92vw"
                      className="case__next-img"
                    />
                    <span className="case__next-text">
                      <span className="case__next-title">{other.title}</span>
                      <span className="case__next-kind t-small">{other.category} · {other.kind === 'concept' ? 'Concept dimostrativo' : 'Prodotto reale'}</span>
                    </span>
                    <Icon name="arrow" size={18} />
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </article>
  )
}
