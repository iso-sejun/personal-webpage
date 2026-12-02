import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'

const LIGHT_THEME_COLOR = '#dadada'
const DARK_THEME_COLOR = '#252525'

function apply(on: boolean) {
  const root = document.documentElement
  if (on) root.dataset.invert = ''
  else delete root.dataset.invert
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', on ? DARK_THEME_COLOR : LIGHT_THEME_COLOR)
}

/**
 * Inverted-colors mode. Toggling sets `data-invert` on <html>, which swaps
 * every color token in index.css. Where supported, the change is revealed as a
 * circle growing out of the element that was clicked.
 */
export function useInvert() {
  const [inverted, setInverted] = useState(false)

  const toggle = useCallback(
    (origin?: HTMLElement | null) => {
      const next = !inverted
      const commit = () => {
        flushSync(() => setInverted(next))
        apply(next)
      }

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || reduceMotion) {
        commit()
        return
      }

      const rect = origin?.getBoundingClientRect()
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = document.startViewTransition(commit)
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 450, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
    },
    [inverted],
  )

  return { inverted, toggle }
}
