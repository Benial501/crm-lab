/**
 * Predisposizione analytics, volutamente inattiva.
 *
 * Nessun ID, nessun script di terze parti e nessun cookie vengono caricati
 * da questo file. Gli eventi vengono accodati solo se in futuro:
 * 1. un sistema di consenso registra esplicitamente il consenso analytics;
 * 2. viene installato un dataLayer compatibile (per esempio GTM/GA4).
 *
 * Finché entrambe le condizioni mancano, trackEvent è un no-op.
 */
export type AnalyticsEvent =
  | 'whatsapp_click'
  | 'email_click'
  | 'quote_cta_click'
  | 'contact_form_submit'
  | 'service_page_view'

type DataLayerWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>
}

const CONSENT_KEY = 'crm-lab-analytics-consent'

function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === 'granted'
  } catch {
    return false
  }
}

export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}) {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return
  const dataLayer = (window as DataLayerWindow).dataLayer
  if (!Array.isArray(dataLayer)) return
  dataLayer.push({ event, ...params })
}
