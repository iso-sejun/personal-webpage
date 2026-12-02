import { useState } from 'react'
import { ABOUT, INTERESTS, MAX_INTERESTS, SOCIALS, type Interest } from '@/content'
import { ArrowDown, Shuffle, Smile } from './icons'

if (import.meta.env.DEV && INTERESTS.length > MAX_INTERESTS) {
  console.warn(
    `content.ts: INTERESTS has ${INTERESTS.length} entries; only the first ${MAX_INTERESTS} are shown.`,
  )
}
const interests: Interest[] = INTERESTS.slice(0, MAX_INTERESTS)

export function About() {
  const [selected, setSelected] = useState(0)
  // Clamp so removing interests (e.g. during hot reload) never points past the end.
  const idx = Math.min(selected, interests.length - 1)
  const interest = interests[idx] as Interest | undefined

  return (
    <section id="about" className="section about">
      <article className="photo-card">
        <div className="photo-card-img">
          <img src={ABOUT.photo} alt={ABOUT.photoAlt} />
          <span className="photo-script" aria-hidden>
            {ABOUT.photoScript}
          </span>
        </div>
        <div className="photo-card-body">
          <p className="tiny strong">{ABOUT.caption}</p>
          <div className="controls">
            <a className="btn outline" href={SOCIALS.instagram.href} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a className="btn red" href={SOCIALS.github.href} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            {interests.length > 0 && (
              <>
                <span className="count" title="Interests">
                  {interests.length}
                </span>
                <button
                  type="button"
                  className="icon-plain"
                  aria-label="Next interest"
                  onClick={() => setSelected((idx + 1) % interests.length)}
                >
                  <Shuffle />
                </button>
              </>
            )}
            <a
              className="icon-btn dark lg"
              href={SOCIALS.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Smile width={20} height={20} />
            </a>
          </div>
          {interest && (
            <p className="interest-line" aria-live="polite">
              <b>{interest.title}</b> — {interest.desc}
            </p>
          )}
          <div className="interest-tabs">
            {interests.map((it, i) => (
              <button
                key={`${i}-${it.title}`}
                type="button"
                className={i === idx ? 'active' : ''}
                onClick={() => setSelected(i)}
              >
                {it.title}
              </button>
            ))}
          </div>
        </div>
      </article>

      <div className="about-copy">
        <h2 className="caps-heading">{ABOUT.heading}</h2>
        <p className="lede">{ABOUT.lede}</p>

        <div className="gray-card">
          <div className="gray-card-head">
            <span className="icon-chip">
              <Smile width={15} height={15} />
            </span>
            <span className="tiny strong">{ABOUT.cardTitle}</span>
          </div>
          <dl className="favorites">
            {ABOUT.favorites.map((f) => (
              <div key={f.label}>
                <dt className="card-subtitle">{f.label}:</dt>
                <dd className="small">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a className="icon-btn dark edge-btn" href="#hobbies" aria-label="Next section">
        <ArrowDown width={16} height={16} />
      </a>
    </section>
  )
}
