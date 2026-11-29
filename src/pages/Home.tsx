import ThemeToggle from '../components/ThemeToggle'
import IconLinks from '../components/IconLinks'
import PageLinks from '../components/PageLinks'
import BinaryBackground from '../components/BinaryBackground'
import IdBadge from '../components/IdBadge'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <main className="hero">
        <BinaryBackground fixed={false} />
        <div className="herobody">
          <div className="intro card">
            <h1>Hi, I’m Sarina</h1>
            <p className="lead">A fourth year Computer Science student who builds full stack apps, research tools and award winning hackathon projects, with Java, Python, React and Spring Boot.</p>
            <div className="hero-links">
              <IconLinks variant="hero" />
              <PageLinks showHome={false} withIcons />
            </div>
          </div>
          <IdBadge />
        </div>
      </main>
      <Footer />
    </>
  )
}
