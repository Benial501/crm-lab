import { channels, channelHref } from '../data/site'
import { trackEvent } from '../lib/analytics'
import { Icon } from './Icon'
import './WhatsAppFloat.css'

/** Accesso rapido a WhatsApp su mobile, usando solo il canale già configurato. */
export function WhatsAppFloat() {
  const whatsapp = channels.find((channel) => channel.id === 'whatsapp')
  const href = whatsapp ? channelHref(whatsapp) : null
  if (!href) return null

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivimi su WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { placement: 'floating' })}
    >
      <Icon name="whatsapp" size={24} />
      <span>WhatsApp</span>
    </a>
  )
}
