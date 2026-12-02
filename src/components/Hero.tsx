import { NAV, SITE } from '@/content'
import { Flower, Spiral } from './Doodles'
import { Heart } from './icons'

export function Hero({
  inverted,
  onToggle,
}: {
  inverted: boolean
  onToggle: (origin: HTMLElement) => void
}) {
  const on = inverted
  const [first, ...rest] = SITE.name.split(' ')

  return (
    <section className="hero" aria-label="Intro">
      <h1 className="hero-word" aria-label={SITE.name}>
        {SITE.heroWord}
      </h1>

      <div className="widget">
        <span className="widget-badge" aria-hidden>
          <span>
            <Heart width={20} height={20} />
          </span>
        </span>
        <p className="widget-name">
          <span>{first}</span>
          <span>{rest.join(' ')}</span>
        </p>
        <p className="widget-lines">
          student, crocheter, reader
          <br />
          professional boba enjoyer
        </p>
        <nav className="widget-links" aria-label="Quick links">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className={`widget-toggle${on ? ' on' : ''}`}
          aria-pressed={on}
          aria-label="Invert colors"
          title="Invert colors"
          onClick={(e) => onToggle(e.currentTarget)}
        >
          <span />
        </button>
      </div>

      <Flower className="doodle doodle-flower" />
      <Spiral className="doodle doodle-spiral" />
      <span className="doodle doodle-word" aria-hidden>
        {SITE.doodleWord}
      </span>
    </section>
  )
}
