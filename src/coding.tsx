import { useEffect, useMemo, useState } from 'react'
import { badges, cfHandle, cfLadder, leetcode as lc, profiles } from './data'
import { Block, Ext, Title } from './pages'
import { BadgeGem, Sprite, SpriteName } from './sprites'

/* ------------------------------------------------ LeetCode ------------------------------------------------ */
const SEGS = 24
function XpBar({ value, max, tone }: { value: number; max: number; tone: 'easy' | 'med' | 'hard' }) {
  const on = Math.max(1, Math.round((value / max) * SEGS))
  return <div className={`xpbar ${tone}`} aria-hidden="true">{Array.from({ length: SEGS }, (_, i) => <i key={i} className={i < on ? 'on' : ''} />)}</div>
}
const Tile = ({ sprite, label, value }: { sprite?: SpriteName; label: string; value: string }) => (
  <div className="tile-stat">{sprite && <Sprite name={sprite} size={22} />}<span>{label}</span><b>{value}</b></div>
)

function LeetCodeHall() {
  const [sel, setSel] = useState(badges[1].id)
  const cur = badges.find(b => b.id === sel) ?? badges[0]
  const accept = ((lc.accepted / lc.submissions) * 100).toFixed(1)
  const top = Math.max(lc.easy, lc.medium, lc.hard)
  return (
    <section className="panel lc">
      <div className="card-head">
        <h2>LeetCode</h2>
        <Ext href={lc.url} className="btn-link">{lc.display}</Ext>
      </div>
      <div className="lc-big">
        <div><b>{lc.accepted.toLocaleString()}</b><span>accepted</span></div>
        <div><b>{lc.submissions.toLocaleString()}</b><span>submissions</span></div>
        <div><b>{accept}%</b><span>acceptance</span></div>
      </div>
      <div className="diff">
        <div><span>Easy</span><XpBar value={lc.easy} max={top} tone="easy" /><b>{lc.easy}</b></div>
        <div><span>Medium</span><XpBar value={lc.medium} max={top} tone="med" /><b>{lc.medium}</b></div>
        <div><span>Hard</span><XpBar value={lc.hard} max={top} tone="hard" /><b>{lc.hard}</b></div>
      </div>

      <h3 className="inv-title">Badges <span className="meta">{badges.length} collected</span></h3>
      <div className="inventory" role="listbox" aria-label="LeetCode badges">
        {badges.map(b => (
          <button key={b.id} role="option" aria-selected={sel === b.id} className={`slot${sel === b.id ? ' on' : ''}`} onClick={() => setSel(b.id)} onMouseEnter={() => setSel(b.id)} onFocus={() => setSel(b.id)}>
            <BadgeGem b={b} size={52} /><span className="sr">{b.name}</span>
          </button>
        ))}
      </div>
      <div className="tooltip item" aria-live="polite"><h3>{cur.name}</h3><p>{cur.note}</p></div>

      <div className="tiles">
        <Tile sprite="flame" label="Streak" value={`${lc.streak} days`} />
        <Tile sprite="calendar" label="Daily challenges" value={String(lc.dcc)} />
        <Tile sprite="trophy" label="Contest rank" value={`#${lc.contestRank}`} />
        <Tile sprite="book" label="Solutions" value={String(lc.solutions)} />
        <Tile sprite="heart" label="Upvotes" value={String(lc.upvotes)} />
        <Tile label="Language" value={lc.lang} />
      </div>
      <p className="meta">Snapshot from my LeetCode Rewind 2026.</p>
    </section>
  )
}

/* ------------------------------------------------ Codeforces ------------------------------------------------ */
type Sub = { creationTimeSeconds: number; verdict?: string; problem: { contestId?: number; index: string; rating?: number } }
type Change = { newRating: number; ratingUpdateTimeSeconds: number }
type CfUser = { rating?: number; maxRating?: number; rank?: string }
type CfData = { user: CfUser; solved: number; total: number; days: Map<string, number>; byRating: Map<number, number>; hist: Change[] }
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const level = (n: number) => (n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4)
const cap = (s?: string) => (s ? s[0].toUpperCase() + s.slice(1) : '-')

function useCodeforces() {
  const [data, setData] = useState<CfData | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const api = (m: string) => fetch(`https://codeforces.com/api/${m}`).then(r => r.json())
    Promise.all([api(`user.info?handles=${cfHandle}`), api(`user.status?handle=${cfHandle}`), api(`user.rating?handle=${cfHandle}`)]).then(([u, s, r]) => {
      if (u.status !== 'OK' || s.status !== 'OK') throw new Error('api')
      const subs: Sub[] = s.result
      const solved = new Set<string>(), days = new Map<string, number>(), byRating = new Map<number, number>()
      for (const x of subs) {
        const id = `${x.problem.contestId}-${x.problem.index}`
        if (x.verdict === 'OK' && !solved.has(id)) { solved.add(id); if (x.problem.rating) byRating.set(x.problem.rating, (byRating.get(x.problem.rating) ?? 0) + 1) }
        const k = dayKey(new Date(x.creationTimeSeconds * 1000))
        days.set(k, (days.get(k) ?? 0) + 1)
      }
      setData({ user: u.result[0], solved: solved.size, total: subs.length, days, byRating, hist: r.status === 'OK' ? r.result : [] })
    }).catch(() => setFailed(true))
  }, [])
  return { data, failed }
}

function SolvedByRating({ by }: { by: Map<number, number> }) {
  const rows = [...by.entries()].sort((a, b) => a[0] - b[0])
  if (!rows.length) return null
  const max = Math.max(...rows.map(r => r[1]))
  return (
    <div className="byrating" aria-label="Problems solved by problem rating">
      {rows.map(([r, n]) => (
        <div key={r} title={`${n} solved at ${r}`}><i style={{ height: `${Math.max(6, (n / max) * 100)}%` }} /><span>{r}</span></div>
      ))}
    </div>
  )
}

function CodeforcesGrind() {
  const { data, failed } = useCodeforces()
  const today = useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return t }, [])
  const cells = useMemo(() => { const s = new Date(today); s.setDate(today.getDate() - today.getDay() - 52 * 7); return Array.from({ length: 53 * 7 }, (_, i) => { const d = new Date(s); d.setDate(s.getDate() + i); return d }) }, [today])
  const counts = cells.map(d => (d > today ? -1 : data?.days.get(dayKey(d)) ?? 0))
  const yearTotal = counts.reduce((a, n) => a + Math.max(n, 0), 0)
  const active = counts.filter(n => n > 0).length
  let best = 0, run = 0
  for (const n of counts) { if (n > 0) { run++; best = Math.max(best, run) } else if (n === 0) run = 0 }
  let cur = 0
  for (let i = counts.length - 1; i >= 0; i--) { if (counts[i] < 0) continue; if (counts[i] > 0) cur++; else if (i === counts.length - 1 || counts[i + 1] < 0) continue; else break }
  const u = data?.user
  const ladderIdx = Math.max(0, cfLadder.map(l => l.rank).indexOf(u?.rank ?? 'pupil'))
  const here = cfLadder[ladderIdx], next = cfLadder[ladderIdx + 1]
  const prog = u?.rating && next ? Math.min(100, Math.max(0, ((u.rating - here.from) / (next.from - here.from)) * 100)) : 0
  return (
    <section className="panel cf">
      <div className="card-head"><h2>Codeforces grind</h2><Ext href={`https://codeforces.com/profile/${cfHandle}`} className="btn-link">{cfHandle}</Ext></div>
      {failed && <p className="meta">Could not load live Codeforces data. Open the profile to see it.</p>}
      {!data && !failed && <p className="meta">Loading from Codeforces…</p>}
      {data && (
        <>
          <div className="lc-big">
            <div><b>{u?.rating ?? '-'}</b><span>rating</span></div>
            <div><b>{u?.maxRating ?? '-'}</b><span>max rating</span></div>
            <div><b>{data.solved}</b><span>problems solved</span></div>
            <div><b>{data.hist.length}</b><span>rated contests</span></div>
          </div>
          <div className="ladder">
            <p><b>{cap(u?.rank)}</b> on Codeforces, <b>{here.shinobi}</b> on the shinobi ladder{next && <> · next: {cap(next.rank)} ({next.shinobi}) at {next.from}</>}</p>
            {next && <div className="xpbar hard-free" role="progressbar" aria-valuenow={Math.round(prog)} aria-valuemin={0} aria-valuemax={100} aria-label={`Progress to ${next.rank}`}>{Array.from({ length: SEGS }, (_, i) => <i key={i} className={i < Math.round((prog / 100) * SEGS) ? 'on' : ''} />)}</div>}
          </div>
          <h3>Solved by problem rating</h3>
          <SolvedByRating by={data.byRating} />
          <h3>Last 12 months</h3>
          <p className="meta">{yearTotal} submissions on {active} days · longest streak {best} days · current streak {cur} days</p>
          <div className="heat-scroll">
            <div className="heat" role="img" aria-label={`Submission heatmap: ${yearTotal} submissions in the last year`}>
              {cells.map((d, i) => <i key={i} className={counts[i] < 0 ? 'x' : `l${level(counts[i])}`} title={counts[i] < 0 ? '' : `${counts[i]} submission${counts[i] === 1 ? '' : 's'} on ${d.toDateString()}`} />)}
            </div>
          </div>
          <div className="legend meta">Stone <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> Diamond</div>
        </>
      )}
    </section>
  )
}

export function Coding() {
  return (
    <>
      <Title sprite="pickaxe" lead="Problem solving in C++ on LeetCode, Codeforces and CodeChef, plus maths puzzles on Matiks.">Coding</Title>
      <LeetCodeHall />
      <CodeforcesGrind />
      <Block title="Other profiles">
        <div className="grid three">
          {profiles.filter(p => p.label !== 'LeetCode' && p.label !== 'Codeforces').map(p => (
            <a key={p.label} className="panel tile" href={p.href} target="_blank" rel="noopener noreferrer"><p className="meta">{p.label}</p><h3>{p.handle}</h3></a>
          ))}
        </div>
      </Block>
    </>
  )
}
