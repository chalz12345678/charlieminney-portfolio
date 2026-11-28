import type { Metadata } from 'next'
import Link from 'next/link'
import { img } from '@/lib/asset'
import { projects } from '@/lib/content'

const intro = 'Everything I’ve built, from my undergrad capstone back to my high school senior thesis.'

export const metadata: Metadata = { title: 'Projects', description: intro }

export default function ProjectsPage() {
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
                <h2 className="pgrid__title">{p.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
