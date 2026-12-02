import PageShell from '../components/PageShell'
import { ROLES, EDUCATION } from '../data/experience'

export default function Experience() {
  return (
    <PageShell current="Experience" title={<h1>Experience</h1>} intro={<p>Where I’ve built, researched and taught.</p>}>
      <section>
        <div className="tiles">
          {ROLES.map(r => (
            <article className="tile role" key={r.title}>
              <p className="when">{r.when}</p>
              <h2 className="rtitle">{r.title} <span className="logo" role="img" aria-label={r.logo.alt} style={{ WebkitMaskImage: `url(${r.logo.src})`, maskImage: `url(${r.logo.src})` }}></span></h2>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>Education</h2>
        <div className="edu">
          <h3 className="rtitle">{EDUCATION.title}</h3>
          <p>{EDUCATION.dates}</p>
          <p>{EDUCATION.courses}</p>
        </div>
      </section>
    </PageShell>
  )
}
