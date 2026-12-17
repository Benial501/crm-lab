type IconProps = {
  name:
    | 'arrow'
    | 'arrow-down'
    | 'window'
    | 'layers'
    | 'bars'
    | 'code'
    | 'bag'
    | 'flow'
    | 'panel'
    | 'menu'
    | 'close'
    | 'check'
    | 'play'
    | 'mail'
    | 'instagram'
    | 'tiktok'
    | 'whatsapp'
  size?: number
  className?: string
}

/**
 * Glifi disegnati per questo sito: tratto 1px, nessun arrotondamento,
 * stessa logica di linea dei separatori di sezione.
 */
export function Icon({ name, size = 16, className }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
    focusable: 'false' as const,
    className,
  }

  switch (name) {
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M4 12h15.5M13.5 6l6 6-6 6" />
        </svg>
      )
    case 'arrow-down':
      return (
        <svg {...common}>
          <path d="M12 4v15.5M6 13.5l6 6 6-6" />
        </svg>
      )
    case 'code':
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="19" height="16" rx="1.5" />
          <path d="M2.5 8h19" />
          <path d="m9.5 12.5-2 2 2 2M14.5 12.5l2 2-2 2" />
        </svg>
      )
    case 'bag':
      return (
        <svg {...common}>
          <path d="M4 7.5h16l-1.1 12a1.5 1.5 0 0 1-1.5 1.35H6.6A1.5 1.5 0 0 1 5.1 19.5Z" />
          <path d="M8.75 10V6.25a3.25 3.25 0 0 1 6.5 0V10" />
        </svg>
      )
    case 'flow':
      return (
        <svg {...common}>
          <circle cx="5.5" cy="6" r="2.5" />
          <circle cx="18.5" cy="12" r="2.5" />
          <circle cx="5.5" cy="18" r="2.5" />
          <path d="M8 6h4.5a2 2 0 0 1 2 2v1.6M8 18h4.5a2 2 0 0 0 2-2v-1.6" />
        </svg>
      )
    case 'panel':
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="19" height="16" rx="1.5" />
          <path d="M9 4v16" />
          <path d="M12.5 9h6M12.5 13h6M12.5 17h3.5" />
        </svg>
      )
    case 'window':
      return (
        <svg {...common}>
          <rect x="2.5" y="4.5" width="19" height="14" />
          <path d="M2.5 8.5h19M19 15.5v0" />
          <path d="M8 22h8" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...common}>
          <path d="M12 3 2.5 8 12 13l9.5-5L12 3Z" />
          <path d="M2.5 13 12 18l9.5-5" />
          <path d="M2.5 17.5 12 22.5l9.5-5" />
        </svg>
      )
    case 'bars':
      return (
        <svg {...common}>
          <path d="M3 20.5h18" />
          <path d="M6.5 20.5V13M12 20.5V5M17.5 20.5V9.5" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...common}>
          <path d="M3 8h18M3 16h18" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common}>
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      )
    case 'play':
      /* Triangolo pieno: a 16 px due linee incrociate si impastano,
         come per la cornetta di WhatsApp. */
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
      )
    case 'check':
      return (
        <svg {...common}>
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" />
          <path d="m2.5 6.5 9.5 7 9.5-7" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.1" cy="6.9" r="1.05" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'tiktok':
      // Nota musicale ridisegnata a filo, nello stesso tratto delle altre icone.
      return (
        <svg {...common}>
          <path d="M12.2 3.3v12.9a3.6 3.6 0 1 1-3.6-3.6c.37 0 .73.06 1.07.17" />
          <path d="M12.2 3.3c.33 2.76 2.52 4.92 5.3 5.2" />
        </svg>
      )
    case 'whatsapp':
      /* Glifo WhatsApp standard, pieno: bolla e cornetta nelle proporzioni
         originali, centrato nel viewBox. La versione a filo ridisegnata a
         mano risultava storta e poco riconoscibile in piccolo. */
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      )
  }
}
