import PageShell from '../components/PageShell'
import { PROJECTS, type ProjectId } from '../data/projects'

const ids = Object.keys(PROJECTS) as ProjectId[]
const featured = ids.find(id => PROJECTS[id].featured)!
// The featured project comes first; the rest keep their order (Shaghayegh leads the cards).
const rest = ids.filter(id => id !== featured)

export default function Projects() {
  const f = PROJECTS[featured]
  return (
    <PageShell current="Projects" title={<h1>Projects</h1>} intro={<p>Things I’ve built. Pick one for the full story.</p>}>
      <a className="feature" href={`/project/?p=${featured}`}>
        <p className="meta">{f.meta}</p>
        <h2>{f.name}</h2>
        <p className="sum">{f.short}</p>
        <div className="chips">{f.tech.map(t => <i key={t}>{t}</i>)}</div>
        <span className="go">Read the full story</span>
      </a>
      <ul className="pgrid">
        {rest.map(id => {
          const p = PROJECTS[id]
          return (
            <li key={id}>
              <a className="tile" href={`/project/?p=${id}`}>
                <span className="yr">{p.year}</span>
                <h2>{p.name}</h2>
                <p className="sum">{p.short}</p>
                <div className="chips">{p.tech.map(t => <i key={t}>{t}</i>)}</div>
              </a>
            </li>
          )
        })}
      </ul>
    </PageShell>
  )
}
