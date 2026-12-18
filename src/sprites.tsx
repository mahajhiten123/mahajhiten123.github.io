import { useMemo, useState } from 'react'

/* ---------- tiny pixel-art engine: strings of palette letters -> crisp SVG rects ---------- */
type Grid = { rows: string[]; pal: Record<string, string> }

const grids: Record<string, Grid> = {
  grass: { pal: { G: '#5fb832', g: '#3f8f23', D: '#8b5a2b', d: '#6e4520' }, rows: [
    'GGGGGGGGGGGG', 'GgGGGgGGGgGG', 'GDgGDGGgDGGD', 'DDDdDDDDdDDD', 'DdDDDDdDDDdD', 'DDDDdDDDDDDD',
    'DdDDDDDDdDDD', 'DDDDDdDDDDdD', 'DdDDDDdDDDDD', 'DDDdDDDDDdDD', 'DDDDDDDDDDDD', 'dddddddddddd'] },
  craft: { pal: { O: '#3b2412', T: '#c9a063', t: '#a8803f', P: '#9c6b30', p: '#7d5424', b: '#555a6b', S: '#dfe3ee' }, rows: [
    'OOOOOOOOOOOO', 'OTTTTTTTTTTO', 'OTSTTTtTbTTO', 'OTSTTTtTbTTO', 'OOOOOOOOOOOO', 'OPPPPOPPPPPO',
    'OPpPPOPPpPPO', 'OPPPPOPPPPPO', 'OPPpPOPPPPpO', 'OPPPPOPPPPPO', 'OPPPPOPPPPPO', 'OOOOOOOOOOOO'] },
  torch: { pal: { R: '#ff3b30', r: '#b01e1a', Y: '#ff9a8f', B: '#a5703a', b: '#6e4520' }, rows: [
    '....rRRr....', '...rRYRRr...', '...RRRRRR...', '...rRRRRr...', '....rRRr....', '.....Bb.....',
    '.....Bb.....', '.....Bb.....', '.....Bb.....', '.....Bb.....', '.....Bb.....', '.....Bb.....'] },
  compass: { pal: { Y: '#d9a520', y: '#8a6a10', D: '#2b2f4a', R: '#ff3b30', W: '#f1efe6' }, rows: [
    '...YYYYYY...', '..YyDDDDyY..', '.YDDDDDDRDY.', 'YDDDDDDRRDDY', 'YDDDDDRRDDDY', 'YDDDDWWDDDDY',
    'YDDDWWDDDDDY', 'YDDWWDDDDDDY', '.YDWDDDDDDY.', '..YyDDDDyY..', '...YYYYYY...', '............'] },
  pickaxe: { pal: { C: '#4fe3d6', c: '#1b9c93', B: '#8b5a2b' }, rows: [
    '..CCCCCC....', '.CCcccCCCC..', 'CC.....cCCC.', 'C.......cCC.', '........BcC.', '.......BB.C.',
    '......BB....', '.....BB.....', '....BB......', '...BB.......', '..BB........', '.BB.........'] },
  scroll: { pal: { B: '#6e4520', b: '#8b5a2b', T: '#ecd9a8', t: '#c9a063', R: '#e5383b' }, rows: [
    '.BBBBBBBBBB.', 'BbbbbbbbbbbB', '.TTTTTTTTTT.', '.TtTTTTTTtT.', '.TTTRRRRTTT.', '.TTTRRRRTTT.',
    '.TtTTTTTTtT.', '.TTTTTTTTTT.', '.TTTTTTTTTT.', 'BbbbbbbbbbbB', '.BBBBBBBBBB.', '............'] },
  books: { pal: { O: '#3b2412', R: '#c0392b', B: '#2e6fd1', G: '#2e9e4f', Y: '#e0b020', V: '#8e44ad' }, rows: [
    'OOOOOOOOOOOO', 'ORRBBGGYYVVO', 'ORRBBGGYYVVO', 'ORRBBGGYYVVO', 'ORRBBGGYYVVO', 'OOOOOOOOOOOO',
    'OVVYYGGBBRRO', 'OVVYYGGBBRRO', 'OVVYYGGBBRRO', 'OVVYYGGBBRRO', 'OOOOOOOOOOOO', '............'] },
  quill: { pal: { W: '#f1efe6', w: '#aeb3c8', K: '#2b2f4a', B: '#a5703a' }, rows: [
    '.........WWW', '........WWww', '.......WWWw.', '......WWWw..', '.....WWWw...', '....WWBw....',
    '...WBB......', '..BB........', '.KB.........', 'KK..........', '............', '............'] },
  mail: { pal: { O: '#3b2412', W: '#f1efe6', w: '#c9c4b0' }, rows: [
    '............', 'OOOOOOOOOOOO', 'OWWWWWWWWWWO', 'OwOWWWWWWOwO', 'OWwOWWWWOwWO', 'OWWwOOOOwWWO',
    'OWWWWWWWWWWO', 'OWWWWWWWWWWO', 'OOOOOOOOOOOO', '............', '............', '............'] },
  heart: { pal: { R: '#e5383b', r: '#8c1c1f', W: '#ff9a9c' }, rows: [
    '............', '.RRRR..RRRR.', 'RWWRRRRRRRRr', 'RWRRRRRRRRRr', 'RRRRRRRRRRRr', 'RRRRRRRRRRRr',
    '.RRRRRRRRRr.', '..RRRRRRRr..', '...RRRRRr...', '....RRRr....', '.....Rr.....', '............'] },
  xp: { pal: { G: '#7fff3a', g: '#3ddc84', Y: '#e8ff6a' }, rows: [
    '............', '....GGGG....', '..GGYYGGGG..', '..GYYGGGGg..', '.GYGGGGGGgg.', '.GGGGGGGGgg.',
    '.GGGGGGGggg.', '.GGGGGGgggg.', '..GGgggggg..', '...gggggg...', '............', '............'] },
  diamond: { pal: { K: '#0b3d3a', C: '#b8fff8', c: '#4fe3d6', d: '#1b9c93' }, rows: [
    '............', '...KKKKKK...', '..KCCcccdK..', '.KCCcccccdK.', 'KCcccccccddK', 'KKKKKKKKKKKK',
    '.KcccccccdK.', '..KcccccdK..', '...KcccdK...', '....KcdK....', '.....KK.....', '............'] },
  emerald: { pal: { K: '#0b3d1c', C: '#b9ffd2', c: '#3ddc84', d: '#1b9c4f' }, rows: [
    '............', '...KKKKKK...', '..KCCcccdK..', '.KCCcccccdK.', 'KCcccccccddK', 'KKKKKKKKKKKK',
    '.KcccccccdK.', '..KcccccdK..', '...KcccdK...', '....KcdK....', '.....KK.....', '............'] },
  shuriken: { pal: { S: '#c9ced8', s: '#7d8499', K: '#2b2f4a' }, rows: [
    '.....SS.....', '.....SS.....', '....SSSs....', '....SSSs....', '.SSSSSSSSSs.', 'SSSSSKKSSSSs',
    'sSSSSKKSSSSS', '.sSSSSSSSSS.', '....SSSs....', '....SSSs....', '.....SS.....', '.....SS.....'] },
  flame: { pal: { O: '#ff8a1f', Y: '#ffd23f', R: '#e5383b' }, rows: [
    '.....R......', '....RR......', '....RRR.....', '...RROR..R..', '..RROOR.RR..', '..RROOORRR..',
    '.RROOYOORR..', '.RROYYYOOR..', '.RROYYYOOR..', '.RROOYYOOR..', '..RROOOORR..', '...RRRRRR...'] },
  trophy: { pal: { Y: '#ffd23f', y: '#c99a10', W: '#fff3b0' }, rows: [
    '.YYYYYYYYYY.', 'YYYWYYYYYyYY', 'Y.YWYYYYYy.Y', 'Y.YYYYYYYy.Y', '.YYYYYYYYyY.', '..YYYYYYyy..',
    '....YYyy....', '.....Yy.....', '.....Yy.....', '...yYYYYyy..', '..yyyyyyyy..', '............'] },
  calendar: { pal: { R: '#e5383b', W: '#f1efe6', k: '#2b2f4a' }, rows: [
    'RRRRRRRRRRRR', 'RRRRRRRRRRRR', 'WWWWWWWWWWWW', 'WkWkWkWkWkWW', 'WWWWWWWWWWWW', 'WkWkWkWkWkWW',
    'WWWWWWWWWWWW', 'WkWkWkWkWWWW', 'WWWWWWWWWWWW', 'WWWWWWWWWWWW', '............', '............'] },
  book: { pal: { O: '#3b2412', P: '#8e44ad', p: '#6c2f87', Y: '#ffd23f', W: '#f1efe6' }, rows: [
    '............', '.OOOOOOOOOO.', 'OPPPPPPPPPpO', 'OPPYYYYPPPpO', 'OPPPPPPPPPpO', 'OPPYYYPPPPpO',
    'OPPPPPPPPPpO', 'OPPPPPPPPPpO', 'OWWWWWWWWWWO', 'OWWWWWWWWWWO', '.OOOOOOOOOO.', '............'] },
  avatar: { pal: { H: '#14141c', S: '#f2c9a0', K: '#2b2f4a', W: '#dfe7ff', O: '#ff8a1f', P: '#c9ced8', M: '#b5654a' }, rows: [
    '....HHHHHHHH....', '...HHHHHHHHHH...', '..HHHHHHHHHHHH..', '..HHHHHHHHHHHH..', '..OOOOOPPOOOOO..',
    '..HSSSPPPPSSSH..', '..HSKKKKSKKKKH..', '..HSKWKSSKWKSH..', '..HSKKKSSKKKSH..', '..HSSSSSSSSSSH..',
    '...SSSSMMSSSS...', '....SSSSSSSS....', '.....SSSSSS.....', '..OOOOSSSSOOOO..', '.OOOOOOOOOOOOOO.', 'OOOOOOOOOOOOOOOO'] },
}
export type SpriteName = keyof typeof grids

const cache: Record<string, { w: number; h: number; rects: { x: number; y: number; w: number; c: string }[] }> = {}
function build(name: string) {
  if (cache[name]) return cache[name]
  const { rows, pal } = grids[name]
  const w = Math.max(...rows.map(r => r.length))
  const rects: { x: number; y: number; w: number; c: string }[] = []
  rows.forEach((raw, y) => {
    const r = raw.padEnd(w, '.')
    let x = 0
    while (x < w) {
      const ch = r[x]
      if (ch === '.' || !pal[ch]) { x++; continue }
      let e = x
      while (e + 1 < w && r[e + 1] === ch) e++
      rects.push({ x, y, w: e - x + 1, c: pal[ch] })
      x = e + 1
    }
  })
  return (cache[name] = { w, h: rows.length, rects })
}

export function Sprite({ name, size = 24, className = '', title }: { name: SpriteName; size?: number; className?: string; title?: string }) {
  const s = build(name as string)
  return (
    <svg className={`sprite ${className}`} width={size} height={(size * s.h) / s.w} viewBox={`0 0 ${s.w} ${s.h}`}
      shapeRendering="crispEdges" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {s.rects.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />)}
    </svg>
  )
}

/* ---------- LeetCode-style hexagon badge, drawn from scratch ---------- */
export type BadgeSpec = { id: string; name: string; note: string; main: string; ring: string; label: string; sub?: string; shield?: boolean }
export function BadgeGem({ b, size = 56 }: { b: BadgeSpec; size?: number }) {
  return (
    <svg viewBox="0 0 48 52" width={size} height={(size * 52) / 48} aria-hidden="true" className="gem">
      {b.shield ? (
        <>
          <path d="M24 2 L43 9 V27 C43 38 35 46 24 50 C13 46 5 38 5 27 V9 Z" fill="#14172b" stroke={b.ring} strokeWidth="2.5" />
          <path d="M24 8 L37 13 V26 C37 34 31 40 24 43 Z" fill={b.main} />
          <path d="M24 8 L11 13 V26 C11 34 17 40 24 43 Z" fill={b.main} opacity=".55" />
          <path d="M16 18 L24 26 L32 18" fill="none" stroke="#14172b" strokeWidth="2.4" />
        </>
      ) : (
        <>
          <polygon points="24,2 44,13 44,39 24,50 4,39 4,13" fill="#14172b" stroke={b.ring} strokeWidth="2.5" />
          <polygon points="24,8 39,16.5 39,35.5 24,44 9,35.5 9,16.5" fill="none" stroke={b.main} strokeWidth="2" strokeDasharray="3 2" opacity=".9" />
          <polygon points="24,13 34.5,19 34.5,33 24,39 13.5,33 13.5,19" fill={b.main} opacity=".16" />
          <text x="24" y={b.sub ? 28 : 31} textAnchor="middle" className="gem-label" fill="#f1efe6" fontSize={b.label.length > 3 ? 10 : b.label.length === 3 ? 12 : 15}>{b.label}</text>
          {b.sub && <text x="24" y="37" textAnchor="middle" className="gem-label" fill={b.main} fontSize="7">{b.sub}</text>}
        </>
      )}
    </svg>
  )
}

/* ---------- company / school logo slot: drop public/logos/<key>.svg, else a pixel tile with initials ---------- */
export function Logo({ k, name, size = 48 }: { k?: string; name: string; size?: number }) {
  const [ok, setOk] = useState(!!k)
  const initials = name.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join('')
  return (
    <span className="logo" style={{ width: size, height: size }}>
      {ok && k
        ? <img src={`${import.meta.env.BASE_URL}logos/${k}.svg`} alt={`${name} logo`} width={size} height={size} onError={() => setOk(false)} />
        : <b aria-hidden="true" style={{ fontSize: size * 0.34 }}>{initials}</b>}
    </span>
  )
}

/* ---------- the hero world: seeded, deterministic, crisp pixels ---------- */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const W = 192, H = 64, WATER_Y = 46
const hill = (x: number) => 37 + Math.round(2.5 * Math.sin(x / 13) + 1.2 * Math.sin(x / 5.1))
const surf = (x: number) => (x < 108 ? hill(x) : Math.round(hill(x) * (1 - Math.min(1, (x - 108) / 14)) + 54 * Math.min(1, (x - 108) / 14)))

export function Scene() {
  const el = useMemo(() => {
    const r = rng(7)
    const out: { x: number; y: number; w: number; h: number; c: string; o?: number }[] = []
    const add = (x: number, y: number, w: number, h: number, c: string, o?: number) => out.push({ x, y, w, h, c, o })
    for (let x = 0; x < W; x++) {
      const top = surf(x)
      if (top > WATER_Y) {
        add(x, WATER_Y, 1, top - WATER_Y, '#2f7fd1', 0.9)
        if (x % 5 === 0) add(x, WATER_Y, 1, 1, '#8fc8ff')
        add(x, top, 1, 3, '#e3d19a'); add(x, top + 3, 1, H - top - 3, '#6b6f80')
      } else {
        add(x, top, 1, 1, '#5fb832'); add(x, top + 1, 1, 1, '#3f8f23')
        add(x, top + 2, 1, 4, '#8b5a2b'); add(x, top + 6, 1, H - top - 6, '#6b6f80')
        if (r() < 0.25) add(x, top + 3 + Math.floor(r() * 3), 1, 1, '#6e4520')
      }
      if (r() < 0.2) add(x, top + 8 + Math.floor(r() * (H - top - 9)), 1, 1, '#565a6b')
    }
    const ores: [string, number][] = [['#2a2c38', 14], ['#d8a37a', 9], ['#ffd23f', 5], ['#e5383b', 6]]
    for (const [c, n] of ores) for (let i = 0; i < n; i++) {
      const x = 4 + Math.floor(r() * (W - 8)), y = surf(x) + 9 + Math.floor(r() * (H - surf(x) - 12))
      if (surf(x) <= WATER_Y + 4) { add(x, y, 2, 1, c); add(x, y + 1, 1, 1, c) }
    }
    ;[[150, 40], [166, 34]].forEach(([x, y]) => { add(x, y, 2, 2, '#4fe3d6'); add(x + 1, y + 1, 2, 1, '#4fe3d6') })
    const tree = (x: number) => { const t = surf(x); add(x, t - 6, 2, 6, '#6e4520'); add(x - 3, t - 11, 8, 5, '#2f7d1f'); add(x - 2, t - 13, 6, 2, '#3f8f23'); add(x - 3, t - 9, 1, 1, '#256416') }
    tree(30); tree(74); tree(96)
    return out
  }, [])
  const stars = useMemo(() => { const r = rng(21); return Array.from({ length: 34 }, () => ({ x: Math.floor(r() * W), y: Math.floor(r() * 30), d: r() * 3 })) }, [])
  return (
    <svg className="scene" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax meet" shapeRendering="crispEdges" aria-hidden="true">
      <g className="stars">{stars.map((s, i) => <rect key={i} x={s.x} y={s.y} width="1" height="1" fill="#fff" style={{ animationDelay: `${s.d}s` }} />)}</g>
      <g className="clouds" fill="#fff">
        <rect x="18" y="10" width="14" height="3" /><rect x="21" y="8" width="8" height="2" />
        <rect x="84" y="5" width="18" height="3" /><rect x="88" y="3" width="9" height="2" />
        <rect x="140" y="14" width="12" height="3" /><rect x="143" y="12" width="6" height="2" />
      </g>
      {el.map((e, i) => <rect key={i} x={e.x} y={e.y} width={e.w} height={e.h} fill={e.c} opacity={e.o} />)}
      <g className="ship" transform="translate(138 33)">
        <rect x="9" y="0" width="1" height="10" fill="#3b2412" />
        <rect x="10" y="1" width="7" height="7" fill="#f1efe6" /><rect x="2" y="3" width="7" height="5" fill="#f1efe6" />
        <rect x="9" y="-2" width="4" height="2" fill="#e5383b" />
        <rect x="0" y="10" width="21" height="2" fill="#6e4520" /><rect x="2" y="12" width="17" height="2" fill="#8b5a2b" />
      </g>
    </svg>
  )
}
