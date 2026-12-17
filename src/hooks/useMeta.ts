import { useEffect } from 'react'

type Meta = {
  title: string
  description: string
  canonical?: string
  robots?: string
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

const setTag = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

const ensureMeta = (selector: string, attrs: Record<string, string>) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    Object.entries(attrs).forEach(([key, value]) => el?.setAttribute(key, value))
    document.head.appendChild(el)
  }
  return el
}

/**
 * Aggiorna title, description, canonical, Open Graph, Twitter e dati
 * strutturati al cambio di pagina. La SPA resta tale: questi tag aiutano
 * browser, condivisione e crawler che eseguono JavaScript, senza fingere
 * un rendering lato server che il progetto non ha.
 */
export function useMeta({ title, description, canonical, robots, jsonLd }: Meta) {
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    document.title = title
    setTag('meta[name="description"]', 'content', description)
    setTag('meta[property="og:title"]', 'content', title)
    setTag('meta[property="og:description"]', 'content', description)
    setTag('meta[name="twitter:title"]', 'content', title)
    setTag('meta[name="twitter:description"]', 'content', description)

    if (canonical) {
      setTag('link[rel="canonical"]', 'href', canonical)
      setTag('meta[property="og:url"]', 'content', canonical)
    }

    const robotsTag = ensureMeta('meta[name="robots"]', { name: 'robots', content: 'index,follow' })
    robotsTag.setAttribute('content', robots ?? 'index,follow')

    document.head.querySelector('script[data-page-jsonld="true"]')?.remove()
    if (jsonLdText) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.pageJsonld = 'true'
      script.textContent = jsonLdText
      document.head.appendChild(script)
    }

    return () => {
      document.head.querySelector('script[data-page-jsonld="true"]')?.remove()
    }
  }, [title, description, canonical, robots, jsonLdText])
}
