import { PROJECTS } from '@/content'
import { ArrowUpRight, Pin, Sparkle, Square } from './icons'

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <p className="tiny strong section-label">selected projects</p>
      <div className="project-grid">
        {PROJECTS.map((p, i) => {
          const featured = i === PROJECTS.length - 1
          return (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-card${featured ? ' featured' : ''}`}
            >
              {featured && (
                <span className="pin-badge" aria-hidden>
                  <Pin width={22} height={22} />
                </span>
              )}
              <div className="project-head">
                {!featured && (
                  <span className="icon-chip dark">
                    <Sparkle width={12} height={12} />
                  </span>
                )}
                <h3>{p.title}</h3>
                {featured && <Square className="project-corner" width={16} height={16} />}
              </div>
              <p className="small">{p.desc}</p>
              <span className="project-link tiny strong">
                {p.linkLabel} · {p.year} <ArrowUpRight width={11} height={11} />
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
