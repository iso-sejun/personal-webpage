import { Swirls } from './components/Doodles'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Hobbies } from './components/Hobbies'
import { Projects } from './components/Projects'
import { Footer, PlayerBar } from './components/PlayerBar'
import { useInvert } from './useInvert'

export default function App() {
  const { inverted, toggle } = useInvert()

  return (
    <div className="page" id="top">
      <Swirls />
      <main className="frame">
        <Header />
        <Hero inverted={inverted} onToggle={toggle} />
        <About />
        <Hobbies />
        <Projects />
        <PlayerBar />
        <Footer />
      </main>
    </div>
  )
}
