import { useState } from 'react'
import { HOBBIES, HOBBIES_INTRO } from '@/content'
import { ArrowUpRight, Plus } from './icons'

export function Hobbies() {
  const [idx, setIdx] = useState(0)
  const hobby = HOBBIES[idx]
  const next = () => setIdx((i) => (i + 1) % HOBBIES.length)

  return (
    <section id="hobbies" className="section band hobbies">
      <div className="collage">
        <figure className="collage-back">
          <img src={HOBBIES_INTRO.photo} alt={HOBBIES_INTRO.photoAlt} />
          <span className="bubble" aria-hidden>
            <i />
            <i />
            <i />
          </span>
        </figure>
        <figure className={`collage-front fit-${hobby.fit}`}>
          <img key={hobby.title} src={hobby.image} alt={hobby.imageAlt} />
          <button type="button" className="plus-badge" onClick={next} aria-label="Next hobby">
            <Plus width={18} height={18} />
          </button>
        </figure>
      </div>

      <div className="hobby-copy">
        <h2 className="title">{HOBBIES_INTRO.heading}</h2>
        <div className="hobby-tabs" role="tablist" aria-label="Hobbies">
          {HOBBIES.map((h, i) => (
            <button
              key={h.title}
              type="button"
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
            >
              {h.title}
            </button>
          ))}
        </div>
        <p className="small hobby-body">{hobby.body}</p>
        {/* Row keeps its height when a hobby has no link, so the text doesn't shift */}
        <div className="hobby-actions">
          {hobby.link && (
            <a className="pill gray" href={hobby.link.href} target="_blank" rel="noopener noreferrer">
              {hobby.link.label} <ArrowUpRight width={12} height={12} />
            </a>
          )}
        </div>
      </div>

    </section>
  )
}
