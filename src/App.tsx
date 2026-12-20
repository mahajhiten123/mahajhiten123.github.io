import { useEffect, useState } from 'react'
import { HashRouter, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Backend } from './backend'
import { Coding } from './coding'
import { Concepts, Contact, Experience, Home, Interviews, Blog, Post, Projects } from './pages'
import { me } from './data'
import { Sprite, SpriteName } from './sprites'

const nav: { label: string; to: string; icon: SpriteName }[] = [
  { label: 'Home', to: '/', icon: 'grass' },
  { label: 'Projects', to: '/projects', icon: 'craft' },
  { label: 'Backend', to: '/backend', icon: 'torch' },
  { label: 'Experience', to: '/experience', icon: 'compass' },
  { label: 'Coding', to: '/coding', icon: 'pickaxe' },
  { label: 'Interviews', to: '/interviews', icon: 'scroll' },
  { label: 'Concepts', to: '/concepts', icon: 'books' },
  { label: 'Blog', to: '/blog', icon: 'quill' },
  { label: 'Contact', to: '/contact', icon: 'mail' },
]

type Theme = 'night' | 'day'
function useTheme(): [Theme, () => void] {
  const [t, setT] = useState<Theme>(() => (document.documentElement.dataset.theme === 'day' ? 'day' : 'night'))
  useEffect(() => {
    document.documentElement.dataset.theme = t
    try { localStorage.setItem('theme', t) } catch { /* storage unavailable: theme still applies for this visit */ }
  }, [t])
  return [t, () => setT(t === 'night' ? 'day' : 'night')]
}

function Hotbar() {
  const { pathname } = useLocation()
  const go = useNavigate()
  const [hover, setHover] = useState<string | null>(null)
  const [pct, setPct] = useState(0)
  const current = nav.find(n => (n.to === '/' ? pathname === '/' : pathname.startsWith(n.to)))

  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement
      const max = d.scrollHeight - d.clientHeight
      setPct(max > 0 ? Math.round((d.scrollTop / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(el.tagName) || el.isContentEditable) return
      const i = Number(e.key)
      if (i >= 1 && i <= nav.length) go(nav[i - 1].to)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  return (
    <div className="dock">
      <div className="item-name" aria-hidden="true">{hover ?? current?.label ?? ''}</div>
      <div className="xp" role="progressbar" aria-label="Page scroll progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${pct}%` }} /><b>{pct}</b>
      </div>
      <nav className="hotbar" aria-label="Main">
        {nav.map((n, i) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'} aria-label={`${n.label} (key ${i + 1})`}
            onMouseEnter={() => setHover(n.label)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n.label)} onBlur={() => setHover(null)}>
            <Sprite name={n.icon} size={28} /><i>{i + 1}</i>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

function Shell() {
  const { pathname } = useLocation()
  const [theme, toggle] = useTheme()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap bar">
          <NavLink to="/" className="brand"><Sprite name="avatar" size={28} />{me.name}</NavLink>
          <div className="bar-right">
            <a className="btn small" href={`${import.meta.env.BASE_URL}cv.pdf?v=20261220`} target="_blank" rel="noopener noreferrer">Resume</a>
            <button className="btn small" onClick={toggle} aria-label={`Switch to ${theme === 'night' ? 'day' : 'night'} mode`}>{theme === 'night' ? 'Day' : 'Night'}</button>
          </div>
        </div>
      </header>
      <main id="main" className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/backend" element={<Backend />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/achievements" element={<Navigate to="/experience" replace />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/interviews/:slug" element={<Post />} />
          <Route path="/concepts" element={<Concepts />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="panel"><h1>Chunk not loaded</h1><p>That page does not exist. <NavLink to="/">Go back to spawn</NavLink>.</p></section>} />
        </Routes>
      </main>
      <footer>
        <div className="wrap">
          <p>© {new Date().getFullYear()} {me.name}. Built with React.</p>
        </div>
      </footer>
      <Hotbar />
    </>
  )
}

export default function App() { return <HashRouter><Shell /></HashRouter> }
