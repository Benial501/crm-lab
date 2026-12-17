import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Picture } from '../components/Picture'
import { VideoFigure } from '../components/VideoFigure'
import { Reveal } from '../components/Reveal'
import { Rail } from '../components/Rail'
import { projects, type Project } from '../data/projects'
import './Projects.css'

function ProjectActions({ project }: { project: Project }) {
  return (
    <p className="work__actions">
      <Link to={`/progetti/${project.slug}`} className="btn work__open">
        Scopri {project.brand}
        <Icon name="arrow" size={16} className="btn__arrow" />
      </Link>
      {project.action?.external ? (
        <a href={project.action.href} className="link" target="_blank" rel="noopener noreferrer">
          {project.action.label}<Icon name="arrow" size={14} />
        </a>
      ) : project.action ? (
        <Link to={project.action.href} className="link">{project.action.label}<Icon name="arrow" size={14} /></Link>
      ) : null}
      <Link to={project.serviceHref} className="link">Servizio: {project.serviceLabel}<Icon name="arrow" size={14} /></Link>
    </p>
  )
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const main = project.shots[0]
  const isConcept = project.kind === 'concept'
  return (
    <Reveal className={`work card${featured ? ' work--featured' : ''}`}>
      {project.video ? (
        <VideoFigure
          video={project.video}
          sizes={featured ? '(min-width: 1100px) 820px, 94vw' : '(min-width: 900px) 620px, 94vw'}
          priority={featured}
          className="work__main"
        />
      ) : (
        <figure className="work__main">
          <Picture base={main.base} widths={main.widths} alt={main.alt} sizes="94vw" className="work__main-img" width={1600} height={1000} />
        </figure>
      )}
      <div className="work__body">
        <p className="work__tags">
          <span className="work__category">{project.category}</span>
          <span className={`work__badge${isConcept ? '' : ' work__badge--real'}`}>
            {isConcept ? 'Concept dimostrativo' : 'Prodotto reale in uso'}
          </span>
        </p>
        <h3 className="work__title">{project.brand}</h3>
        <p className="t-small work__kind">{project.title}</p>
        <p className="work__blurb">{project.blurb}</p>
        {featured && (
          <ul className="work__highlights">
            {project.canTry.slice(0, 3).map((item) => <li key={item}><Icon name="check" size={16} />{item}</li>)}
          </ul>
        )}
        <ProjectActions project={project} />
      </div>
    </Reveal>
  )
}

export function Projects() {
  const featured = projects.find((project) => project.slug === 'wallt') ?? projects[0]
  const concepts = projects.filter((project) => project.slug !== featured.slug)

  return (
    <section className="band projects" id="progetti" aria-labelledby="progetti-title">
      <div className="board">
        <div className="band-head">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2 className="band-head__title" id="progetti-title">Un prodotto reale e quattro concept da esplorare</h2>
          </div>
          <p className="band-head__body">
            WALLT è un prodotto CRM LAB realmente in uso. Asporto, Linea Outdoor, Casale Aurora e
            ATELIER sono concept dimostrativi costruiti dallo studio, non lavori commissionati da
            clienti: li mostro per rendere visibili approccio, interfacce e possibilità.
          </p>
        </div>

        <p className="rail-hint" aria-hidden="true">Scorri di lato <span>→</span></p>
        <Rail desktop className="projects__rail" label="Progetti">
          <ProjectCard project={featured} featured />
          {concepts.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </Rail>
      </div>
    </section>
  )
}
