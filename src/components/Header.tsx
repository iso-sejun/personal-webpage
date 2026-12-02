import { NAV, SITE, SOCIALS } from '@/content'
import { ArrowUpRight, Instagram, Sparkle } from './icons'

export function Header() {
  return (
    <header className="header">
      <div className="header-row">
        <a href="#top" className="brand">
          <strong>{SITE.name}</strong>
          <span>{SITE.subtitle}</span>
        </a>

        <nav className="nav" aria-label="Sections">
          {NAV.map((item, i) => (
            <span key={item.href} className="nav-item">
              {i > 0 && <span className="nav-dot" aria-hidden>·</span>}
              <a href={item.href}>{item.label}</a>
            </span>
          ))}
          <Sparkle className="nav-mark" width={14} height={14} />
        </nav>

        <div className="header-right">
          <span className="header-label">
            find me
            <small>on instagram</small>
          </span>
          <a
            className="icon-btn dark"
            href={SOCIALS.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <Instagram width={16} height={16} />
          </a>
        </div>
      </div>

      <div className="header-sub">
        <p className="tagline">{SITE.tagline}</p>
        <a
          className="pill outline"
          href={SOCIALS.linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Say hi <ArrowUpRight width={13} height={13} />
        </a>
      </div>
    </header>
  )
}
