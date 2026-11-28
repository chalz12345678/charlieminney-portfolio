import type { Metadata } from 'next'
import Link from 'next/link'
import { img } from '@/lib/asset'
import { projects } from '@/lib/content'

const intro = 'Everything I’ve built, from my undergrad capstone back to my high school senior thesis.'

export const metadata: Metadata = { title: 'Projects', description: intro }

export default function ProjectsPage() {
  const n = String(projects.length).padStart(2, '0')
  return (
    <article className="art">
      <header className="wrap art__head" data-enter>
        <Link href="/" className="back-arrow" aria-label="Back to the homepage" style={{ '--i': 0 } as React.CSSProperties}>
          <span aria-hidden="true">←</span>
          <span className="mono">Back</span>
        </Link>
        <p className="mono muted" style={{ '--i': 0 } as React.CSSProperties}>
          Engineering work
        </p>
        <h1 style={{ '--i': 1 } as React.CSSProperties}>
          Projects<span className="accent">.</span>
        </h1>
        <p className="project__summary" style={{ '--i': 2 } as React.CSSProperties}>
          {intro}
        </p>
      </header>
      <div className="wrap">
        <ul className="pgrid">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}/`} className="pgrid__card">
                <div className="pgrid__media">
                  <img {...img(p.cover.src, '(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw')} alt={p.cover.alt} loading={i < 3 ? 'eager' : 'lazy'} />
                  <div className="pgrid__overlay" aria-hidden="true">
                    <p>{p.summary}</p>
                    <span className="mono pgrid__cta">
                      View project <span>→</span>
                    </span>
                  </div>
                </div>
                <div className="pgrid__body">
                  <p className="mono flow__count">
                    <span>
                      {String(i + 1).padStart(2, '0')} / {n}
                    </span>
                    <span>{p.context}</span>
                  </p>
                  <h2 className="pgrid__title">{p.title}</h2>
                  <p className="pgrid__summary">{p.summary}</p>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
