import { useEffect } from 'react'
import PageShell from '../components/PageShell'
import { getProject } from '../data/projects'

export default function Project() {
  const d = getProject(new URLSearchParams(location.search).get('p'))
  useEffect(() => {
    document.title = d.name + ' · Sarina Kavoli'
    const og = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (og) og.content = document.title
  }, [d])
  return (
    <PageShell
      current="Projects"
      currentIsParent
      mainClassName="detail"
      title={<h1>{d.name}</h1>}
      intro={<p style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>{d.meta}</p>}
    >
      <section><p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-secondary)', maxWidth: 700 }}>{d.summary}</p></section>
      <section>
        <h2>What I built</h2>
        <ul>{d.points.map(t => <li key={t}>{t}</li>)}</ul>
        <div className="chips" style={{ marginTop: 12 }}>{d.tech.map(t => <i key={t}>{t}</i>)}</div>
        <div className="actions">
          {d.links.map(([t, u], k) => <a key={u} className={'pill' + (k ? '' : ' primary')} href={u} target="_blank" rel="noopener">{t}</a>)}
        </div>
      </section>
    </PageShell>
  )
}
