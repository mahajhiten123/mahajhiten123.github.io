import { backendDecisions, backendToolbox, projects } from './data'
import { Block, Ext, SkillTips, Title } from './pages'
import { Sprite } from './sprites'

/* Redstone-style request flow for the Restaurant Management System. Node labels come only from the project description. */
function Flow() {
  const node = (x: number, y: number, w: number, label: string, sub: string, tone = 'var(--panel2)') => (
    <g>
      <rect x={x} y={y} width={w} height="52" fill={tone} stroke="var(--outline)" strokeWidth="3" />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className="n-title">{label}</text>
      <text x={x + w / 2} y={y + 40} textAnchor="middle" className="n-sub">{sub}</text>
    </g>
  )
  const wire = (d: string) => <path d={d} className="wire" fill="none" />
  return (
    <svg viewBox="0 0 760 250" className="flow" role="img" aria-label="Request flow: client calls the REST API in Go, orders go through channels to goroutine workers, reads are served from Redis in front of the database.">
      {wire('M130 60 H190')}{wire('M340 60 H400')}{wire('M550 60 H610')}
      {wire('M265 86 V150 H330')}{wire('M470 176 H610')}
      {node(20, 34, 110, 'Client', 'web or app')}
      {node(190, 34, 150, 'REST API', 'Go · auth')}
      {node(400, 34, 150, 'Order channel', 'channels')}
      {node(610, 34, 130, 'Workers', 'goroutines')}
      {node(330, 150, 140, 'Redis', 'menu · user data', 'var(--redstone-soft)')}
      {node(610, 150, 130, 'Database', 'source of truth')}
      <text x="190" y="140" className="note">hot reads</text>
      <text x="480" y="168" className="note">on a miss</text>
    </svg>
  )
}

/* Download pipeline for the Concurrent File Downloader. Steps come from the project README. */
function DownloadFlow() {
  const node = (x: number, y: number, w: number, label: string, sub: string, tone = 'var(--panel2)') => (
    <g>
      <rect x={x} y={y} width={w} height="52" fill={tone} stroke="var(--outline)" strokeWidth="3" />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className="n-title">{label}</text>
      <text x={x + w / 2} y={y + 40} textAnchor="middle" className="n-sub">{sub}</text>
    </g>
  )
  const wire = (d: string) => <path d={d} className="wire" fill="none" />
  return (
    <svg viewBox="0 0 760 250" className="flow" role="img" aria-label="Download flow: fetch file metadata, split the file into 4 MB chunks, a pool of worker goroutines downloads chunks with HTTP Range requests, a mutex guards writes to the output file, and a progress bar updates; failed chunks are retried.">
      {wire('M130 60 H190')}{wire('M340 60 H400')}{wire('M550 60 H610')}
      {wire('M440 86 V150')}{wire('M610 176 H470')}
      {node(20, 34, 110, 'Metadata', 'file size')}
      {node(190, 34, 150, 'Chunk planner', '4 MB chunks')}
      {node(400, 34, 150, 'Worker pool', 'goroutines')}
      {node(610, 34, 130, 'Server', 'Range requests')}
      {node(330, 150, 140, 'Output file', 'mutex-guarded writes', 'var(--redstone-soft)')}
      {node(610, 150, 130, 'Progress bar', 'live updates')}
      <text x="200" y="140" className="note">failed chunks are retried</text>
    </svg>
  )
}

export function Backend() {
  const rms = projects.find(p => p.title === 'Restaurant Management System')
  const dl = projects.find(p => p.title === 'Concurrent File Downloader')
  return (
    <>
      <Title sprite="torch" lead="Services that stay fast under load: Go, Redis and REST for the restaurant backend, and goroutines with HTTP Range requests for a concurrent file downloader.">Backend development</Title>

      <section className="panel">
        <div className="card-head"><h2>Restaurant Management System</h2>{rms && <Ext href={rms.url}>GitHub</Ext>}</div>
        <p>A Go backend for order processing and user authentication over REST. Follow the signal from left to right.</p>
        <Flow />
      </section>

      <section className="panel">
        <div className="card-head"><h2>Concurrent File Downloader</h2>{dl && <Ext href={dl.url}>GitHub</Ext>}</div>
        <p>A Go command-line tool that splits a file into 4 MB chunks and downloads them in parallel with HTTP Range requests. Follow the signal from left to right.</p>
        <DownloadFlow />
      </section>

      <Block title="Design decisions">
        <div className="grid three">
          {backendDecisions.map(d => (
            <article key={d.title} className="panel decision"><Sprite name={d.icon} size={30} /><h3>{d.title}</h3><p>{d.body}</p></article>
          ))}
        </div>
      </Block>

      <Block title="Toolbox"><SkillTips list={backendToolbox} /></Block>
    </>
  )
}
