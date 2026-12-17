import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { servicePageBySlug, servicePages } from '../data/servicePages'
import { areaServed, channels, channelHref, founder } from '../data/site'
import { useMeta } from '../hooks/useMeta'
import { trackEvent } from '../lib/analytics'
import './ServicePage.css'

export function ServicePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const page = servicePageBySlug(slug)

  const canonical = page ? `https://www.crm-lab.it/servizi/${page.slug}/` : 'https://www.crm-lab.it/'
  useMeta({
    title: page?.seoTitle ?? 'Servizi | CRM LAB',
    description: page?.description ?? 'Servizi digitali CRM LAB.',
    canonical,
    jsonLd: page
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: page.title,
            description: page.description,
            url: canonical,
            provider: {
              '@type': 'ProfessionalService',
              name: 'CRM LAB',
              url: 'https://www.crm-lab.it/',
              founder: { '@type': 'Person', name: founder.name, url: founder.personalSite },
            },
            areaServed: areaServed.map((name) => ({ '@type': 'City', name })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.crm-lab.it/' },
              { '@type': 'ListItem', position: 2, name: 'Servizi', item: 'https://www.crm-lab.it/#servizi' },
              { '@type': 'ListItem', position: 3, name: page.title, item: canonical },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ]
      : undefined,
  })

  useEffect(() => {
    if (page) trackEvent('service_page_view', { service: page.slug })
  }, [page])

  if (!page) return <Navigate to="/#servizi" replace />

  const whatsapp = channels.find((channel) => channel.id === 'whatsapp')
  const whatsappHref = whatsapp ? channelHref(whatsapp) : null
  const email = channels.find((channel) => channel.id === 'email')
  const emailHref = email ? channelHref(email) : null

  const askQuote = () => {
    trackEvent('quote_cta_click', { placement: `service-${page.slug}` })
    navigate('/', { state: { scrollTo: 'contatti', presetTopic: page.contactTopic } })
  }

  return (
    <article className="service-page">
      <header className="service-hero">
        <div className="board">
          <nav className="crumbs" aria-label="Percorso">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#servizi">Servizi</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.title}</span>
          </nav>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="service-hero__title">{page.h1}</h1>
          <div className="service-hero__grid">
            <div className="service-hero__copy">
              {page.hero.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="service-hero__actions">
                <button type="button" className="btn" onClick={askQuote}>
                  Richiedi un preventivo
                  <Icon name="arrow" size={15} className="btn__arrow" />
                </button>
                {whatsappHref && (
                  <a
                    className="btn btn--ghost"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { placement: `service-${page.slug}` })}
                  >
                    <Icon name="whatsapp" size={17} /> WhatsApp
                  </a>
                )}
              </div>
            </div>
            <aside className="service-price card" aria-label="Prezzo e perimetro">
              <p className="service-price__label">Investimento</p>
              <p className="service-price__value">{page.priceLabel}</p>
              <p>{page.priceNote}</p>
              <p className="service-price__area">
                Area seguita anche con confronti diretti: {areaServed.join(', ')}. Nessuna sede
                dichiarata: il progetto viene definito in base a esigenze e modalità di lavoro.
              </p>
            </aside>
          </div>
        </div>
      </header>

      <section className="band service-section" aria-labelledby="problemi-title">
        <div className="board service-two">
          <div>
            <p className="eyebrow">Problemi che risolve</p>
            <h2 id="problemi-title">Da dove si parte, di solito</h2>
            <ul className="check-list">
              {page.problems.map((problem) => (
                <li key={problem}><Icon name="check" size={17} />{problem}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Soluzione</p>
            <h2>Come lo imposto</h2>
            {page.solutions.map((paragraph) => <p key={paragraph} className="service-copy">{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="band service-section" aria-labelledby="funzioni-title">
        <div className="board">
          <div className="band-head">
            <h2 className="band-head__title" id="funzioni-title">Cosa può includere</h2>
            <p className="band-head__body">Il perimetro finale viene scritto nel preventivo: queste sono le funzioni valutate in base al progetto, non un pacchetto uguale per tutti.</p>
          </div>
          <ul className="feature-grid">
            {page.features.map((feature, index) => (
              <Reveal as="li" key={feature} delay={index * 45} className="feature-card card">
                <Icon name="check" size={18} className="glyph" />
                <span>{feature}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band service-section" aria-labelledby="processo-title">
        <div className="board">
          <div className="band-head">
            <h2 className="band-head__title" id="processo-title">Processo</h2>
            <p className="band-head__body">Cinque passaggi chiari, con un referente diretto dall’analisi alla consegna.</p>
          </div>
          <ol className="service-process">
            {page.process.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 55} className="service-step card">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="band service-section" aria-labelledby="esempi-title">
        <div className="board">
          <div className="band-head">
            <h2 className="band-head__title" id="esempi-title">Esempi di applicazione</h2>
            <p className="band-head__body">WALLT è un prodotto reale. Gli altri progetti citati sono concept dimostrativi, non lavori commissionati.</p>
          </div>
          <div className="example-grid">
            {page.examples.map((example) => (
              <article className="example-card card" key={example.title}>
                <h3>{example.title}</h3>
                <p>{example.body}</p>
                {example.href && example.label && (
                  <Link className="link" to={example.href}>{example.label}<Icon name="arrow" size={14} /></Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band service-section" aria-labelledby="faq-servizio-title">
        <div className="board service-faq-wrap">
          <div>
            <p className="eyebrow">Domande frequenti</p>
            <h2 id="faq-servizio-title">Prima di chiedere un preventivo</h2>
          </div>
          <div className="faq__list">
            {page.faqs.map((faq) => (
              <details className="faq__item" key={faq.q}>
                <summary className="faq__q"><span>{faq.q}</span><Icon name="arrow" size={16} className="faq__mark" /></summary>
                <p className="faq__a">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band service-cta" aria-labelledby="cta-servizio-title">
        <div className="board service-cta__inner">
          <div>
            <p className="eyebrow">Prossimo passo</p>
            <h2 id="cta-servizio-title">{page.ctaTitle}</h2>
            <p>{page.ctaBody}</p>
          </div>
          <div className="service-cta__actions">
            <button type="button" className="btn" onClick={askQuote}>Richiedi un preventivo<Icon name="arrow" size={15} className="btn__arrow" /></button>
            {emailHref && <a className="btn btn--ghost" href={emailHref} onClick={() => trackEvent('email_click', { placement: `service-${page.slug}` })}>Scrivimi via email</a>}
          </div>
        </div>
        <nav className="board service-related" aria-label="Altri servizi">
          <p>Altri servizi</p>
          <ul>
            {servicePages.filter((item) => item.slug !== page.slug).map((item) => (
              <li key={item.slug}><Link to={`/servizi/${item.slug}/`}>{item.title}</Link></li>
            ))}
          </ul>
        </nav>
      </section>
    </article>
  )
}
