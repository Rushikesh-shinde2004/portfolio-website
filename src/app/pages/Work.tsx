import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects, site } from '../../data/site'
import { GithubMark } from '../components/brand'
import { Lines, Reveal, Tag } from '../components/motion'

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />

  const index = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-[1100px] px-5 pt-24 sm:px-8 sm:pt-32">
      <Link
        to="/#work"
        className="inline-flex items-center gap-1.5 text-[12.5px] text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-3.5" />
        All work
      </Link>

      <div className="relative mt-7 overflow-hidden rounded-[24px] border border-line">
        <div className="relative aspect-[16/9] sm:aspect-[16/7]">
          <img
            src={project.thumb}
            alt={`${project.title} — abstract cover render`}
            width={1392}
            height={752}
            className="size-full object-cover opacity-90"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-transparent" />
          <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-center justify-between gap-3 sm:inset-x-7 sm:bottom-5">
            <span className="mono text-[10px] uppercase tracking-[0.16em] text-fg/70">
              {project.index} / {project.kind}
            </span>
            <span className="mono text-[10px] uppercase tracking-[0.16em] text-fg/50">{project.year}</span>
          </div>
        </div>
      </div>

      <div className="mt-10 max-w-[780px]">
        <Lines
          as="h1"
          className="font-display max-w-[20ch] text-balance text-[clamp(32px,5.4vw,58px)] leading-[1.02]"
          lines={[project.title]}
        />

        <p className="mt-6 max-w-[58ch] text-pretty text-[16px] leading-[1.65] text-fg/85 sm:text-[18px]">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <dl className="border-y border-line py-5">
            {[
              ['Type', 'Personal lab project'],
              ['Role', 'Build & configuration'],
              ['Year', project.year],
              ['Status', 'Working'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-baseline gap-3 py-1.5">
                <dt className="mono w-[74px] shrink-0 text-[10px] uppercase tracking-[0.1em] text-faint">{label}</dt>
                <dd className="text-[13px] text-fg/85">{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="label mt-8">What I built</h2>
          <ol className="mt-4">
            {project.highlights.map((highlight, i) => (
              <Reveal key={highlight} delay={i * 0.04}>
                <li className="flex gap-3 border-t border-line py-3.5">
                  <span className="mono shrink-0 pt-0.5 text-[10.5px] text-faint">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[13px] leading-relaxed text-muted">{highlight}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </aside>

        <div>
          <h2 className="label">Approach</h2>
          <div className="mt-5 max-w-[64ch]">
            {project.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <p
                  className={
                    i === 0
                      ? 'text-[16px] leading-[1.7] text-fg/90'
                      : 'mt-5 text-[14.5px] leading-[1.78] text-muted'
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <h2 className="label mt-12">Decisions that mattered</h2>
          <div className="mt-4">
            {project.decisions.map((decision, i) => (
              <Reveal key={decision.title} delay={i * 0.04}>
                <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <p className="text-[13px] font-medium leading-snug text-fg">{decision.title}</p>
                  <p className="text-[13px] leading-relaxed text-muted">{decision.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-[linear-gradient(140deg,rgb(var(--glow)/0.14),rgb(var(--glow2)/0.05))] py-6 pl-6 pr-6">
              <p className="label">What I learned</p>
              <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.7] text-fg/90">{project.learned}</p>
            </div>
          </Reveal>

          <Reveal className="mt-9">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Question about ${project.title}`)}`}
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-fg px-5 text-[12.5px] font-medium text-bg transition-colors hover:bg-accent hover:text-on-accent"
              >
                Ask me about this project
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={site.socials[1].href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-5 text-[12.5px] text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <GithubMark className="size-3.5" />
                GitHub
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-20 block border-t border-line pt-8">
        <p className="label">Next project</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display max-w-[26ch] text-[clamp(24px,3.6vw,40px)] transition-colors group-hover:text-accent">
            {next.title}
          </h2>
          <ArrowRight className="mb-2 size-6 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
        </div>
      </Link>
    </article>
  )
}
