import { FormEvent, ReactNode, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import rope from './posts/rope.md?raw'
import { about, achievements, handles, learning, me, posts, profiles, projects, roles, skills, work, Job, Project } from './data'
import { Icon } from './icons'

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section><h2>{title}</h2>{children}</section>
)
const Row = ({ when, sub, children }: { when: string; sub?: string; children: ReactNode }) => (
  <div className="row"><div className="when">{when}{sub && <><br />{sub}</>}</div><div>{children}</div></div>
)
const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
)

function ProjectEntry({ p }: { p: Project }) {
  return (
    <Row when={p.period}>
      <h3>{p.title}</h3><p>{p.desc}</p>
      <p className="meta">{p.tags.join(', ')} · <Ext href={p.url}>GitHub</Ext></p>
    </Row>
  )
}
function JobEntry({ j }: { j: Job }) {
  return (
    <Row when={j.when} sub={j.place}>
      <h3>{j.title}</h3><p className="meta">{j.org}</p>
      <ul>{j.points.map(t => <li key={t}>{t}</li>)}</ul>
    </Row>
  )
}

export function Home() {
  const [photo, setPhoto] = useState(true)
  return (
    <>
      <div className="intro">
        <div>
          <h1>{me.name}</h1>
          <p className="tag">Open to SDE/MLE/Applied Science roles</p>
          <p className="meta">Interested in Applied ML and Post-training</p>
          {about.map(t => <p key={t}>{t}</p>)}
          <p className="links">
            <Link to="/contact">Contact me</Link> · <a href={`${import.meta.env.BASE_URL}cv.pdf`} target="_blank" rel="noopener noreferrer">CV</a> ·{' '}
            <Ext href="https://github.com/hiten016">GitHub</Ext> · <Ext href="https://linkedin.com/in/hitenm16">LinkedIn</Ext> · <Ext href="https://medium.com/@hiten016">Medium</Ext>
          </p>
        </div>
        {photo && <img className="photo" src={`${import.meta.env.BASE_URL}photo.jpg`} alt={me.name} onError={() => setPhoto(false)} />}
      </div>
      <Section title="News">
        {achievements.slice(0, 4).map(a => <Row key={a.text} when={a.when}>{a.text}</Row>)}
        <p><Link to="/achievements">All achievements</Link></p>
      </Section>
      <Section title="Selected projects">
        {projects.slice(0, 3).map(p => <ProjectEntry key={p.title} p={p} />)}
        <p><Link to="/projects">All projects</Link></p>
      </Section>
      <Section title="Skills">
        {skills.map(s => <Row key={s.group} when={s.group}>{s.items.join(', ')}</Row>)}
      </Section>
    </>
  )
}

export const Projects = () => <><h1>Projects</h1>{projects.map(p => <ProjectEntry key={p.title} p={p} />)}</>

export const Experience = () => (
  <>
    <h1>Experience</h1>
    {work.map(j => <JobEntry key={j.title} j={j} />)}
    <Section title="Teaching and responsibility">{roles.map(j => <JobEntry key={j.title} j={j} />)}</Section>
  </>
)

export const Achievements = () => (
  <><h1>Achievements</h1>{achievements.map(a => <Row key={a.text} when={a.when}>{a.text}</Row>)}</>
)

type Sub = { creationTimeSeconds: number; verdict?: string; problem: { contestId?: number; index: string } }
type CfUser = { rating?: number; maxRating?: number; rank?: string }
type CfData = { user: CfUser; solved: number; total: number; days: Map<string, number> }
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const level = (n: number) => (n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4)
const cap = (s?: string) => (s ? s[0].toUpperCase() + s.slice(1) : '-')

function CodeforcesCard() {
  const [data, setData] = useState<CfData | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const h = 'naruto77'
    Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${h}`).then(r => r.json()),
      fetch(`https://codeforces.com/api/user.status?handle=${h}`).then(r => r.json()),
    ]).then(([u, s]) => {
      if (u.status !== 'OK' || s.status !== 'OK') throw new Error('api')
      const subs: Sub[] = s.result
      const solved = new Set<string>()
      const days = new Map<string, number>()
      for (const x of subs) {
        if (x.verdict === 'OK') solved.add(`${x.problem.contestId}-${x.problem.index}`)
        const k = dayKey(new Date(x.creationTimeSeconds * 1000))
        days.set(k, (days.get(k) ?? 0) + 1)
      }
      setData({ user: u.result[0], solved: solved.size, total: subs.length, days })
    }).catch(() => setFailed(true))
  }, [])

  const today = new Date(); today.setHours(0, 0, 0, 0)
  const start = new Date(today); start.setDate(today.getDate() - today.getDay() - 52 * 7)
  const cells = Array.from({ length: 53 * 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d })
  const counts = cells.map(d => (d > today ? -1 : data?.days.get(dayKey(d)) ?? 0))
  const yearTotal = counts.reduce((a, n) => a + Math.max(n, 0), 0)
  const active = counts.filter(n => n > 0).length
  const u = data?.user
  return (
    <div className="card">
      <div className="card-head"><h3>Codeforces</h3><Ext href="https://codeforces.com/profile/naruto77">naruto77</Ext></div>
      {failed && <p className="meta">Could not load live Codeforces data right now. Open the profile to see it.</p>}
      {!data && !failed && <p className="meta">Loading from Codeforces...</p>}
      {data && (
        <>
          <div className="stats">
            <div><b>{data.solved}</b><span>problems solved</span></div>
            <div><b>{data.total}</b><span>submissions</span></div>
            <div><b>{u?.rating ?? '-'}</b><span>rating</span></div>
            <div><b>{u?.maxRating ?? '-'}</b><span>max rating</span></div>
            <div><b>{cap(u?.rank)}</b><span>rank</span></div>
          </div>
          <p className="meta">{yearTotal} submissions on {active} days in the last year</p>
          <div className="heat-scroll">
            <div className="heat" role="img" aria-label={`Submission heatmap: ${yearTotal} submissions in the last year`}>
              {cells.map((d, i) => (
                <i key={i} className={counts[i] < 0 ? 'x' : `l${level(counts[i])}`}
                  title={counts[i] < 0 ? '' : `${counts[i]} submission${counts[i] === 1 ? '' : 's'} on ${d.toDateString()}`} />
              ))}
            </div>
          </div>
          <div className="legend meta">Less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> More</div>
        </>
      )}
    </div>
  )
}

export const Coding = () => (
  <>
    <h1>Competitive programming</h1>
    <p>Problem solving in C++ on Codeforces, LeetCode and CodeChef, plus maths puzzles on Matiks.</p>
    <CodeforcesCard />
    <div className="link-cards">
      {profiles.map(p => (
        <a key={p.label} className="card link" href={p.href} target="_blank" rel="noopener noreferrer">
          <span className="meta">{p.label}</span><b>{p.handle}</b>
        </a>
      ))}
    </div>
  </>
)

export const Blog = () => (
  <>
    <h1>Blog</h1>
    <p>Notes on ML concepts, learning implementations and paper implementations. More on <Ext href="https://medium.com/@hiten016">Medium</Ext>.</p>
    <Section title="Learning and paper implementations">
      {learning.map(l => (
        <Row key={l.title} when={l.kind}><h3><Ext href={l.url}>{l.title}</Ext></h3><p>{l.desc}</p></Row>
      ))}
    </Section>
    <Section title="Posts">
      {posts.map(p => (
        <Row key={p.slug} when={p.date} sub={`${p.readTime} min read`}>
          <h3><Link to={`/blog/${p.slug}`}>{p.title}</Link></h3><p>{p.excerpt}</p><p className="meta">{p.tags.join(', ')}</p>
        </Row>
      ))}
    </Section>
  </>
)

export function Post() {
  const { slug } = useParams()
  const p = posts.find(x => x.slug === slug)
  if (!p) return <><h1>Post not found</h1><p><Link to="/blog">Back to the blog</Link></p></>
  return (
    <article className="post">
      <p className="meta"><Link to="/blog">Blog</Link> · {p.date} · {p.readTime} min read</p>
      <h1>{p.title}</h1>
      <ReactMarkdown>{rope}</ReactMarkdown>
      <p><Ext href={p.medium}>Read on Medium</Ext></p>
    </article>
  )
}

export function Contact() {
  const [msg, setMsg] = useState('')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget), form = e.currentTarget
    const fail = `Could not send. Email me directly at ${me.email}.`
    if (me.formEndpoint) {
      try {
        const r = await fetch(me.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        setMsg(r.ok ? `Sent. I will reply to ${d.get('email')}.` : fail); if (r.ok) form.reset()
      } catch { setMsg(fail) }
    } else {
      const body = `${d.get('message')}\n\n${d.get('name')} (${d.get('email')})`
      window.location.href = `mailto:${me.email}?subject=${encodeURIComponent('Hello from ' + d.get('name'))}&body=${encodeURIComponent(body)}`
      setMsg('Opening your email app with the message ready to send.')
    }
  }
  return (
    <>
      <h1>Contact me</h1>
      <p>Hiring for search, ranking, recommendation or post-training? Send a note and I will reply.</p>
      <div className="two">
        <form onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" required rows={6} /></label>
          <button type="submit">Send message</button>
          <p role="status" className="meta">{msg}</p>
        </form>
        <div>
          <ul className="contacts">
            {handles.map(h => (
              <li key={h.label}><Icon name={h.icon} /><a href={h.href} target={h.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={`${h.label}: ${h.text}`}>{h.text}</a></li>
            ))}
          </ul>
          <p><a href={`${import.meta.env.BASE_URL}cv.pdf`} target="_blank" rel="noopener noreferrer">Open my CV (PDF)</a></p>
        </div>
      </div>
    </>
  )
}
