import { useEffect, useState } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Achievements, Blog, Coding, Contact, Experience, Home, Post, Projects } from './pages'
import { me } from './data'

const nav: [string, string][] = [
  ['About', '/'], ['Projects', '/projects'], ['Experience', '/experience'],
  ['Achievements', '/achievements'], ['Coding', '/coding'], ['Blog', '/blog'], ['Contact', '/contact'],
]

function Shell() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <header>
        <div className="wrap bar">
          {!isHome && <NavLink to="/" className="brand">{me.name}</NavLink>}
          <button
            className="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
            {nav.map(([t, to]) => <NavLink key={to} to={to} end={to === '/'}>{t}</NavLink>)}
          </nav>
        </div>
      </header>
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<><h1>Page not found</h1><p><NavLink to="/">Go to the home page</NavLink></p></>} />
        </Routes>
      </main>
      <footer><div className="wrap">© {new Date().getFullYear()} {me.name}</div></footer>
    </>
  )
}

export default function App() { return <HashRouter><Shell /></HashRouter> }
