import { SITE, SOCIAL_LIST, SONG } from '@/content'
import { ChevronUp, Play } from './icons'

export function PlayerBar() {
  return (
    <div className="player" role="region" aria-label="Currently looping">
      <div className="player-track" aria-hidden>
        <span className="player-fill" />
      </div>
      <div className="player-row">
        <a className="icon-plain" href="#top" aria-label="Back to top">
          <ChevronUp />
        </a>
        <div className="player-info">
          <img src={SONG.cover} alt="" />
          <div>
            <p>
              Currently looping : <b>{SONG.title}</b>
            </p>
            <span className="tiny">{SONG.artist}</span>
          </div>
        </div>
        <a
          className="icon-btn dark"
          href={SONG.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Play ${SONG.title} by ${SONG.artist} on Spotify`}
        >
          <Play width={14} height={14} />
        </a>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="footer tiny">
      <span>© 2026 {SITE.name}</span>
      <span className="footer-links">
        {SOCIAL_LIST.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </span>
    </footer>
  )
}
