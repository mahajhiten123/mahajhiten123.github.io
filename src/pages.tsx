import { FormEvent, ReactNode, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import {
  about, achievements, concepts, courseShelf, handles, learning, me, posts, projects, roleLine, roles,
  skills, splashes, work, leetcode, Job, Kind, Post as PostT, Project,
} from './data'
import { Icon } from './icons'
import { Logo, Scene, Sprite, SpriteName } from './sprites'

const md = import.meta.glob('./posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
)
export const Title = ({ sprite, children, lead }: { sprite: SpriteName; children: ReactNode; lead?: ReactNode }) => (
  <header className="page-title">
    <Sprite name={sprite} size={40} />
    <div><h1>{children}</h1>{lead && <p className="lead">{lead}</p>}</div>
  </header>
)
export const Block = ({ title, children, id }: { title: string; children: ReactNode; id?: string }) => (
  <section className="block" id={id}><h2>{title}</h2>{children}</section>
)
const Stat = ({ sprite, value, label }: { sprite: SpriteName; value: string; label: string }) => (
  <div className="stat"><Sprite name={sprite} size={26} /><b>{value}</b><span>{label}</span></div>
)

/* ------------------------------------------------ Home ------------------------------------------------ */
function Wanted() {
  const [photo, setPhoto] = useState(true)
  return (
    <aside className="wanted" aria-label="Hiring poster">
      <div className="w-head">WANTED</div>
      <div className="w-pic">
        {photo
          ? <img src={`${import.meta.env.BASE_URL}photo.jpg`} alt={me.name} onError={() => setPhoto(false)} />
          : <Sprite name="avatar" size={132} title={`Pixel portrait of ${me.name}`} />}
      </div>
      <div className="w-name">{me.name}</div>
      <div className="w-for">For SDE, Data Science and ML Engineer roles</div>
      <div className="w-bounty"><Sprite name="emerald" size={22} /><b>{leetcode.accepted.toLocaleString()}</b> LeetCode solves</div>
    </aside>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const icon: SpriteName = p.kind.includes('backend') ? 'torch' : p.kind.includes('nlp') ? 'book' : 'diamond'
  const post = posts.find(x => x.slug === p.blog)
  return (
    <article className="panel project">
      <div className="project-top"><Sprite name={icon} size={30} /><span className="meta">{p.period}</span></div>
      <h3>{p.title}</h3>
      <ul className="chips gold" aria-label="Highlights">{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
      <p>{p.desc}</p>
      <ul className="chips" aria-label="Tech">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="btn-links">
        <Ext href={p.url} className="btn-link"><Icon name="github" />GitHub</Ext>
        {post && <Link to={`/blog/${post.slug}`} className="btn-link">Read the write-up</Link>}
      </div>
    </article>
  )
}

export function Home() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % splashes.length), 3600); return () => clearInterval(t) }, [])
  return (
    <>
      <section className="hero">
        <div className="sun" aria-hidden="true" />
        <Sprite name="shuriken" size={40} className="spin s1" />
        <Sprite name="shuriken" size={24} className="spin s2" />
        <div className="hero-copy">
          <h1 className="title">HITEN<br />MAHAJAN</h1>
          <p className="splash" key={i} aria-hidden="true">{splashes[i]}</p>
          <p className="roles">{roleLine}</p>
          <p className="hero-sub">Competitive Programmer and Applied ML.</p>
          <div className="menu-btns">
            <Link className="btn wide primary" to="/projects">View projects</Link>
            <Link className="btn wide" to="/coding">LeetCode and Codeforces</Link>
            <Link className="btn wide" to="/interviews">Interview experiences</Link>
            <a className="btn wide" href={`${import.meta.env.BASE_URL}cv.pdf?v=20261220`} target="_blank" rel="noopener noreferrer">Open resume</a>
          </div>
        </div>
        <Scene />
      </section>

      <section className="stats-row" aria-label="Player stats">
        <Stat sprite="diamond" value={leetcode.accepted.toLocaleString()} label="LeetCode problems solved" />
        <Stat sprite="flame" value={String(leetcode.streak)} label="day LeetCode streak" />
        <Stat sprite="xp" value="1332 · Pupil" label="Codeforces rating" />
        <Stat sprite="trophy" value="AIR 91" label="Amazon ML Challenge, 70K" />
      </section>

      <section className="panel about">
        <div>
          <h2 className="about-head"><Sprite name="grass" size={30} />About</h2>
          {about.map(t => <p key={t}>{t}</p>)}
          <div className="btn-links">
            <Link to="/contact" className="btn-link"><Icon name="mail" />Contact me</Link>
            <Ext href="https://github.com/hiten016" className="btn-link"><Icon name="github" />GitHub</Ext>
            <Ext href="https://linkedin.com/in/hitenm16" className="btn-link"><Icon name="linkedin" />LinkedIn</Ext>
            <Ext href="https://medium.com/@hiten016" className="btn-link"><Icon name="medium" />Medium</Ext>
          </div>
        </div>
        <Wanted />
      </section>

      <Block title="Selected projects">
        <div className="grid">{projects.slice(0, 3).map(p => <ProjectCard key={p.title} p={p} />)}</div>
        <p className="more"><Link to="/projects" className="btn-link">All projects</Link></p>
      </Block>

      <Block title="Explore">
        <div className="grid three">
          <Link className="panel tile" to="/coding"><Sprite name="pickaxe" size={34} /><h3>Coding</h3><p>LeetCode badges, a live Codeforces grind and rank ladder.</p></Link>
          <Link className="panel tile" to="/interviews"><Sprite name="scroll" size={34} /><h3>Interviews</h3><p>IBM Research, Amazon Applied Science, Adobe and Flipkart Grid.</p></Link>
          <Link className="panel tile" to="/concepts"><Sprite name="books" size={34} /><h3>Concepts</h3><p>A study guide for CC223, Introduction to AI/ML.</p></Link>
        </div>
      </Block>

      <Block title="Skills"><SkillTips /></Block>
    </>
  )
}

export function SkillTips({ list = skills }: { list?: { group: string; items: string[] }[] }) {
  return (
    <div className="grid three">
      {list.map(s => (
        <div className="tooltip" key={s.group}>
          <h3>{s.group}</h3>
          <ul>{s.items.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------ Projects ------------------------------------------------ */
const kinds: { id: Kind | 'all'; label: string }[] = [{ id: 'all', label: 'All' }, { id: 'backend', label: 'Backend' }, { id: 'ml', label: 'Machine learning' }, { id: 'nlp', label: 'NLP' }]
export function Projects() {
  const [k, setK] = useState<Kind | 'all'>('all')
  const list = projects.filter(p => k === 'all' || p.kind.includes(k))
  return (
    <>
      <Title sprite="craft" lead="Each project lists what it is built from. Some come with a write-up.">Projects</Title>
      <div className="filters" role="group" aria-label="Filter projects">
        {kinds.map(x => <button key={x.id} className={`btn small${k === x.id ? ' on' : ''}`} aria-pressed={k === x.id} onClick={() => setK(x.id)}>{x.label}</button>)}
      </div>
      <div className="grid">{list.map(p => <ProjectCard key={p.title} p={p} />)}</div>
    </>
  )
}

/* ------------------------------------------------ Experience ------------------------------------------------ */
function JobEntry({ j }: { j: Job }) {
  return (
    <li className="panel job">
      <Logo k={j.logo} name={j.org} />
      <div>
        <p className="meta">{j.when} · {j.place}</p>
        <h3>{j.title}</h3>
        <p className="org">{j.org}</p>
        <ul>{j.points.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </li>
  )
}
export function Experience() {
  return (
    <>
      <Title sprite="compass" lead="Internships, research and teaching, with the achievements picked up along the way.">Experience</Title>
      <Block title="2025 to 2026"><ol className="voyage">{work.map(j => <JobEntry key={j.title + j.when} j={j} />)}</ol></Block>
      <Block title="Teaching and responsibility">
        <ol className="voyage">
          {roles.map(j => <JobEntry key={j.title} j={j} />)}
        </ol>
        <p className="more">Taught CC223 labs? The <Link to="/concepts">Concepts page</Link> is the study guide I wish students had.</p>
      </Block>
      <Block title="Advancements">
        <ul className="adv">
          {achievements.map(a => (
            <li key={a.title} className="toast">
              <span className="toast-icon">{a.logo ? <Logo k={a.logo} name={a.title} size={40} /> : <Sprite name={a.sprite} size={32} />}</span>
              <div><b>{a.title}</b><p>{a.text}</p><span className="meta">{a.when}</span></div>
            </li>
          ))}
        </ul>
      </Block>
    </>
  )
}

/* ------------------------------------------------ Interviews ------------------------------------------------ */
export function Interviews() {
  const list = posts.filter(p => p.kind === 'interview')
  return (
    <>
      <Title sprite="scroll" lead="First-hand notes on the rounds I went through: what was asked, how I prepared and what I would change.">Interview experiences</Title>
      <div className="grid">
        {list.map(p => (
          <Link key={p.slug} to={`/interviews/${p.slug}`} className="panel iv">
            <Logo k={p.logo} name={p.company ?? p.title} size={56} />
            <div>
              <p className="meta">{p.type}{p.role ? ` · ${p.role}` : ''}</p>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              {p.draft && <span className="chip-status">Write-up in progress</span>}
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

/* ------------------------------------------------ Blog + post ------------------------------------------------ */
export function Blog() {
  const list = posts.filter(p => p.kind === 'blog')
  return (
    <>
      <Title sprite="quill" lead={<>Notes on ML concepts, learning implementations and paper implementations. More on <Ext href="https://medium.com/@hiten016">Medium</Ext>.</>}>Blog</Title>
      <Block title="Posts">
        <div className="grid">
          {list.map(p => (
            <Link key={p.slug} className="panel iv" to={`/blog/${p.slug}`}>
              <Sprite name="quill" size={40} />
              <div><p className="meta">{p.date} · {p.readTime} min read</p><h3>{p.title}</h3><p>{p.excerpt}</p><ul className="chips">{p.tags.map(t => <li key={t}>{t}</li>)}</ul></div>
            </Link>
          ))}
        </div>
      </Block>
      <Block title="Learning and paper implementations">
        <div className="grid">
          {learning.map(l => (
            <div key={l.title} className="panel iv"><Sprite name="book" size={40} /><div><p className="meta">{l.kind}</p><h3><Ext href={l.url}>{l.title}</Ext></h3><p>{l.desc}</p></div></div>
          ))}
        </div>
      </Block>
    </>
  )
}

export function Post() {
  const { slug } = useParams()
  const p: PostT | undefined = posts.find(x => x.slug === slug)
  const back = p?.kind === 'interview' ? { to: '/interviews', label: 'Interviews' } : { to: '/blog', label: 'Blog' }
  if (!p) return <section className="panel"><h1>Post not found</h1><p><Link to="/blog">Back to the blog</Link></p></section>
  const body = md[`./posts/${p.slug}.md`]
  return (
    <article className="panel post">
      <p className="meta"><Link to={back.to}>{back.label}</Link>{p.date ? ` · ${p.date}` : ''}{p.readTime ? ` · ${p.readTime} min read` : ''}</p>
      <h1>{p.title}</h1>
      {p.draft ? (
        <div className="chest">
          <Sprite name="scroll" size={44} />
          <div>
            <p><b>This write-up is still being written.</b> It will cover:</p>
            <ul>{(p.outline ?? []).map(o => <li key={o}>{o}</li>)}</ul>
            <p>Want to talk about it now? <Link to="/contact">Send me a note</Link>.</p>
          </div>
        </div>
      ) : <ReactMarkdown>{body}</ReactMarkdown>}
      {p.medium && <p><Ext href={p.medium}>Read on Medium</Ext></p>}
    </article>
  )
}

/* ------------------------------------------------ Concepts ------------------------------------------------ */
function TrainingDummy() {
  const [lr, setLr] = useState(0.3)
  const [path, setPath] = useState<number[]>([4])
  const x = path[path.length - 1]
  const step = (n: number) => setPath(p => { const q = [...p]; for (let i = 0; i < n; i++) q.push(q[q.length - 1] * (1 - 2 * lr)); return q })
  const sx = (v: number) => 160 + Math.max(-5.6, Math.min(5.6, v)) * 27
  const sy = (v: number) => 166 - Math.min(v * v, 31) * 4.7
  const curve = Array.from({ length: 57 }, (_, i) => { const v = -5.6 + i * 0.2; return `${i ? 'L' : 'M'}${sx(v).toFixed(1)} ${sy(v).toFixed(1)}` }).join(' ')
  const diverging = Math.abs(x) > 5.6
  return (
    <div className="panel dummy">
      <div>
        <h3>Training dummy: gradient descent on f(x) = x²</h3>
        <p>Start at x = 4 and repeat <code>x ← x − η · 2x</code>. Slide the learning rate η, then take steps.</p>
        <label className="slider">Learning rate η: <b>{lr.toFixed(2)}</b>
          <input type="range" min={0.05} max={1.1} step={0.05} value={lr} onChange={e => { setLr(Number(e.target.value)); setPath([4]) }} />
        </label>
        <div className="row-btns">
          <button className="btn small" onClick={() => step(1)}>Step</button>
          <button className="btn small" onClick={() => step(10)}>Run 10 steps</button>
          <button className="btn small" onClick={() => setPath([4])}>Reset</button>
        </div>
        <p role="status" className="meta">
          Steps: {path.length - 1} · x = {Math.abs(x) > 1e4 ? '±∞' : x.toFixed(3)} ·{' '}
          {diverging ? 'It overshoots the valley and blows up. Lower η.' : Math.abs(x) < 0.01 ? 'Reached the bottom.' : lr >= 1 ? 'Bouncing across the valley.' : 'Rolling downhill.'}
        </p>
      </div>
      <svg viewBox="0 0 320 180" role="img" aria-label="Parabola with the gradient descent path">
        <path d={curve} fill="none" stroke="var(--blue)" strokeWidth="2" />
        <line x1="10" y1="166" x2="310" y2="166" stroke="var(--line)" />
        {path.slice(0, 40).map((v, i, a) => i > 0 && (
          <line key={i} x1={sx(a[i - 1])} y1={sy(a[i - 1])} x2={sx(v)} y2={sy(v)} stroke="var(--orange)" strokeWidth="1.5" />
        ))}
        {path.slice(0, 40).map((v, i) => <rect key={i} x={sx(v) - 3} y={sy(v) - 3} width="6" height="6" fill={i === path.length - 1 ? 'var(--emerald)' : 'var(--gold)'} />)}
      </svg>
    </div>
  )
}

export function Concepts() {
  return (
    <>
      <Title sprite="books" lead={<>Study guide for CC223, Introduction to AI/ML. I ran the programming labs as a teaching assistant, so this is organised the way a student meets the ideas: intuition first, then the equation, then the trap.</>}>Concepts</Title>
      <TrainingDummy />
      <Block title="Topics">
        <div className="grid">
          {concepts.map(c => (
            <article className="panel concept" key={c.id} id={c.id}>
              <h3>{c.title}</h3>
              <p>{c.intuition}</p>
              <p className="eq">{c.eq}</p>
              <p className="watch"><b>Watch out:</b> {c.watch}</p>
              <ul className="reslist">{c.resources.map(r => <li key={r.url}><Ext href={r.url}>{r.label}</Ext></li>)}</ul>
            </article>
          ))}
        </div>
      </Block>
      <Block title="Bookshelf">
        <ul className="shelf">{courseShelf.map(r => <li key={r.url} className="panel"><Sprite name="book" size={26} /><Ext href={r.url}>{r.label}</Ext></li>)}</ul>
        <p className="more">More hands-on practice in my <Ext href={learning[0].url}>CS224N notebooks</Ext>.</p>
      </Block>
    </>
  )
}

/* ------------------------------------------------ Contact ------------------------------------------------ */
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
      <Title sprite="mail" lead="Hiring for SDE, data science, ML engineering or applied science? Send a note and I will reply.">Contact</Title>
      <div className="two">
        <form className="panel" onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" required rows={6} /></label>
          <button className="btn primary" type="submit">Send message</button>
          <p role="status" className="meta">{msg}</p>
        </form>
        <div className="panel">
          <ul className="contacts">
            {handles.map(h => (
              <li key={h.label}><a className="btn-link" href={h.href} target={h.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={`${h.label}: ${h.text}`}><Icon name={h.icon} />{h.text}</a></li>
            ))}
          </ul>
          <p><a className="btn-link" href={`${import.meta.env.BASE_URL}cv.pdf?v=20261220`} target="_blank" rel="noopener noreferrer">Open my resume (PDF)</a></p>
        </div>
      </div>
    </>
  )
}
