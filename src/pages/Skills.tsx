import PageShell from '../components/PageShell'
import { SKILLS } from '../data/skills'

export default function Skills() {
  return (
    <PageShell current="Skills" title={<h1>Skills</h1>} intro={<p>The languages and tools I build with.</p>}>
      <section>
        <div className="skillgrid">
          {SKILLS.map(s => (
            <div className="tile" key={s.group}>
              <h2 className="group">{s.group}</h2>
              <div className="chips">{s.items.map(i => <i key={i}>{i}</i>)}</div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
