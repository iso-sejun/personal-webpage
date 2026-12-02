// Hand-drawn line art: background swirls, hero flower and spiral scribble.

export function Swirls() {
  return (
    <svg
      className="swirls"
      viewBox="0 0 1440 1800"
      preserveAspectRatio="none"
      aria-hidden
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        <path
          vectorEffect="non-scaling-stroke"
          d="M-40 260 C 180 120, 320 40, 420 -20 M 260 -30 C 120 120, 40 260, 30 520 C 20 760, 140 980, 60 1260"
        />
        <path
          vectorEffect="non-scaling-stroke"
          d="M 1480 1050 C 1330 1180, 1300 1340, 1380 1500 C 1440 1620, 1330 1760, 1220 1840"
        />
        <path
          vectorEffect="non-scaling-stroke"
          d="M 1180 1860 C 1200 1700, 1260 1560, 1350 1430"
        />
        <path
          vectorEffect="non-scaling-stroke"
          d="M -30 1520 C 60 1600, 90 1700, 70 1840"
        />
      </g>
    </svg>
  )
}

export function Flower({ className }: { className?: string }) {
  const petals = Array.from({ length: 6 }, (_, i) => i * 60)
  return (
    <svg className={className} viewBox="0 0 120 140" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        {petals.map((deg) => (
          <ellipse
            key={deg}
            cx="60"
            cy="38"
            rx="13"
            ry="22"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="9" />
        <circle cx="74" cy="112" r="6" />
        <circle cx="96" cy="96" r="3.5" fill="currentColor" />
      </g>
    </svg>
  )
}

// A loose coil that unwinds into a tail, like a pen scribble.
function coilPath() {
  const pts: string[] = []
  const turns = 6.5
  const steps = 260
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * turns * Math.PI * 2
    const k = i / steps
    const r = 34 - k * 24
    const x = 70 + r * Math.cos(t) + Math.sin(t * 0.5) * 3
    const y = 20 + k * 90 + r * 0.45 * Math.sin(t)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return `M ${pts.join(' L ')} C 70 140, 40 150, 22 170`
}
const COIL = coilPath()

export function Spiral({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 180" aria-hidden>
      <path
        d={COIL}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
