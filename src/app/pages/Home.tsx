import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Code2,
  Container,
  Database,
  Download,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  Phone,
  Send,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Suspense, lazy, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'

import metrics from '../../data/metrics.json'
import {
  certifications,
  education,
  languages,
  profile,
  projects,
  site,
  skills,
  stack,
  type Project,
} from '../../data/site'
import { AgentBuild } from '../components/AgentBuild'
import { GithubMark, LinkedinMark } from '../components/brand'
import { Magnetic, ParticleField } from '../components/effects'
import { useMotion } from '../lib/motion'
import { PipelineDiagram } from '../components/PipelineSvg'
import { Lines, Reveal, SectionHead, SectionRail, Tag, Tilt } from '../components/motion'

const HeroScene = lazy(() => import('../components/HeroScene'))

const EASE = [0.22, 1, 0.36, 1] as const

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const context = (canvas.getContext('webgl2') ?? canvas.getContext('webgl')) as WebGLRenderingContext | null
    if (!context) return false
    // Release the probe context: browsers cap how many live WebGL contexts a
    // page may hold, and the sculpture needs one of its own.
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

const SKILL_ICONS: Record<string, LucideIcon> = {
  Python: Terminal,
  'C / C++': Braces,
  Java: Code2,
  JavaScript: Code2,
  'HTML / CSS': Code2,
  'SQL / MySQL': Database,
  Linux: Terminal,
  Networking: Network,
  'Git / GitHub': GitBranch,
  AWS: Cloud,
  Docker: Container,
  Jenkins: Workflow,
}

export function Home() {
  return (
    <div id="top" className="relative">
      <SectionRail />
      <Hero />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <About />
        <Skills />
        <WorkSection />
        <Process />
        <Education />
        <Contact />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-24 sm:pt-28">
      <ParticleField className="absolute inset-0 h-full w-full opacity-80" count={58} />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[18%] top-1/4 size-[42rem] rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.2),transparent_65%)] blur-[30px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[16%] top-[42%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(var(--glow2)/0.1),transparent_66%)] blur-[30px]"
      />

      <HeroBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-[760px]">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-tint/[0.025] py-1.5 pl-2.5 pr-4 backdrop-blur"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              <span className="mono text-[10px] uppercase tracking-[0.14em] text-muted">{site.status}</span>
            </motion.div>

            <Lines
              as="h1"
              delay={0.15}
              className="font-display mt-6 text-[clamp(48px,7.6vw,94px)] leading-[0.9]"
              lines={['Rushikesh', 'Shinde']}
            />

            <Reveal delay={0.45}>
              <p className="font-display text-metal mt-6 max-w-[19ch] text-balance text-[clamp(22px,2.9vw,34px)] leading-[1.1]">
                Building digital experiences that matter.
              </p>
            </Reveal>

            <Reveal delay={0.52}>
              <p className="mono mt-5 text-[11px] uppercase tracking-[0.13em] text-muted sm:text-[11.5px]">
                Aspiring Software Developer <span className="text-line-strong">/</span> Cloud &amp; DevOps Enthusiast
              </p>
            </Reveal>

            <Reveal delay={0.58}>
              <p className="mt-6 max-w-[52ch] text-pretty text-[15px] leading-[1.7] text-muted sm:text-[16px]">
                {site.intro}
              </p>
            </Reveal>

            <Reveal delay={0.66} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={7}>
                <Link
                  to="/#work"
                  className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(100deg,var(--grad-1),var(--grad-2)_52%,var(--grad-3))] px-6 text-[13.5px] font-medium text-white shadow-[0_10px_40px_-12px_rgb(var(--glow)/0.85)] transition-shadow hover:shadow-[0_16px_50px_-10px_rgb(var(--glow)/0.9)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  Explore my work
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>

              <Magnetic strength={6}>
                <a
                  href={site.resume}
                  download
                  className="glass group inline-flex h-12 items-center gap-2 rounded-full px-5 text-[13.5px] font-medium text-fg transition-colors hover:border-tint/20"
                >
                  <Download className="size-4 text-muted transition-colors group-hover:text-accent-2" />
                  Download résumé
                </a>
              </Magnetic>
            </Reveal>

            <Reveal delay={0.74} className="mt-8 flex items-center gap-3">
              {[
                { href: site.socials[1].href, label: 'GitHub', Icon: GithubMark },
                { href: site.socials[0].href, label: 'LinkedIn', Icon: LinkedinMark },
                { href: `mailto:${site.email}`, label: 'Email', Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="group inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint/[0.02] text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-fg hover:shadow-[0_0_24px_-8px_rgb(var(--glow)/0.8)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
              <span className="ml-1 hidden text-[12px] text-faint sm:block">{site.location}</span>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.8} className="mt-10 sm:mt-12">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
            {site.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="label">{fact.label}</dt>
                <dd className="mt-2 text-[13px] leading-snug text-fg/85">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.84} className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-line pt-6">
            <dl className="flex flex-wrap gap-x-8 gap-y-4">
              {metrics.items.map((item) => (
                <div key={item.label}>
                  <dt className="label">{item.label}</dt>
                  <dd className="mono mt-1 text-[20px] font-medium tracking-tight text-fg">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mono max-w-[34ch] text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-faint">
              Counted at build time by scripts/site_audit.py (Python)
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function HeroBackdrop() {
  const { motion: motionOn } = useMotion()
  // Decided during the first render, so a WebGL visitor never sees the static
  // diagram flash in before the sculpture mounts.
  const [webgl] = useState(supportsWebGL)
  const [onScreen, setOnScreen] = useState(true)
  const stage = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 800], [0, 90])

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new IntersectionObserver((entries) => setOnScreen(entries[0]?.isIntersecting ?? true))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const interactive = webgl && motionOn

  // A decorative layer behind the hero copy: it never takes clicks and never
  // moves the text. The sculpture drifts on the right, like a glow in the dark.
  return (
    <motion.div
      ref={stage}
      aria-hidden
      style={{ y: motionOn ? parallax : 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.6, delay: 0.25, ease: EASE }}
      className="pointer-events-none absolute right-[-38%] top-[30%] z-0 h-[66svh] w-[120%] opacity-[0.16] sm:right-[-24%] sm:top-0 sm:h-[100svh] sm:w-[85%] sm:opacity-55 lg:right-[-6%] lg:w-[62%] lg:opacity-95"
    >
      <div className="size-full">
        {interactive ? (
          <Suspense fallback={<PipelineDiagram />}>
            <HeroScene active={onScreen} />
          </Suspense>
        ) : (
          <PipelineDiagram />
        )}
      </div>
    </motion.div>
  )
}

/* ----------------------------------------------------------------- about */

function About() {
  return (
    <section id="about" className="scroll-mt-24 pt-24 sm:pt-32">
      <SectionHead index="01" title="About" aside="The short version" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <Reveal>
          <div className="gradient-edge relative overflow-hidden rounded-[24px] p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-[radial-gradient(ellipse_at_30%_20%,rgb(var(--glow)/0.22),transparent_58%),radial-gradient(ellipse_at_75%_80%,rgb(var(--glow2)/0.16),transparent_55%)]">
              <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex size-[58%] items-center justify-center rounded-full border border-tint/10">
                  <span aria-hidden className="orbit-ring pointer-events-none absolute inset-0 rounded-full" />
                  <div className="absolute inset-4 rounded-full border border-tint/[0.07]" />
                  <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.28),transparent_70%)] blur-xl" />
                  <span className="font-display relative text-[clamp(48px,7vw,76px)] tracking-[-0.06em] text-metal">RS</span>
                </div>
              </div>

              <span className="absolute left-4 top-4 size-4 border-l border-t border-tint/25" />
              <span className="absolute right-4 top-4 size-4 border-r border-t border-tint/25" />
              <span className="absolute bottom-4 left-4 size-4 border-b border-l border-tint/25" />
              <span className="absolute bottom-4 right-4 size-4 border-b border-r border-tint/25" />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                <span className="mono text-[9px] uppercase tracking-[0.16em] text-faint">Portrait</span>
                <span className="mono text-[9px] uppercase tracking-[0.16em] text-faint">Pune, IN</span>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 px-1 pb-1">
              {[
                { icon: MapPin, label: 'Based in', value: 'Pune, MH' },
                { icon: GraduationCap, label: 'Studying', value: 'MCA, in progress' },
                { icon: Cloud, label: 'Focus', value: 'AWS · Docker' },
                { icon: Sparkles, label: 'Open to', value: 'Full-time' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-line bg-tint/[0.02] px-3 py-2.5">
                  <dt className="mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-faint">
                    <Icon className="size-3" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-[12px] text-fg/85">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div>
          {profile.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p
                className={
                  i === 0
                    ? 'max-w-[58ch] text-pretty text-[19px] leading-[1.55] text-fg sm:text-[22px]'
                    : 'mt-5 max-w-[62ch] text-[14.5px] leading-[1.75] text-muted'
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}

          <div className="mt-9 grid gap-8 border-t border-line pt-7 sm:grid-cols-2">
            <Reveal>
              <p className="label">Career objectives</p>
              <ul className="mt-4 space-y-3">
                {profile.looking.map((item) => (
                  <li key={item} className="flex gap-3 text-[13px] leading-relaxed text-muted">
                    <span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--glow)/0.9)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="label">Strengths</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.strengths.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-tint/[0.025] px-3 py-1.5 text-[11.5px] text-fg/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- skills */

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 pt-24 sm:pt-32">
      <SectionHead index="02" title="Technical skills" aside="Tools I actually use" />

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="max-w-[46ch] text-pretty text-[19px] leading-[1.45] text-fg sm:text-[23px]">
            A working stack, not a list of logos — every item here is something I have configured, broken and fixed.
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mono hidden max-w-[30ch] text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-faint sm:block">
            Hands-on labs · coursework · daily use
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => {
          const Icon = SKILL_ICONS[skill.name] ?? Code2
          return (
            <Reveal key={skill.name} delay={(i % 3) * 0.05}>
              <Tilt max={2.4}>
                <div className="group relative h-full overflow-hidden rounded-[18px] border border-line bg-[linear-gradient(160deg,rgb(var(--tint-rgb)/0.045),rgb(var(--tint-rgb)/0.012))] p-5 transition-colors duration-300 hover:border-tint/20">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-tint/10 bg-tint/[0.04] text-fg/80 transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
                      <Icon className="size-[18px]" strokeWidth={1.6} />
                    </span>
                    <span className="mono text-[9px] uppercase tracking-[0.12em] text-faint">{skill.category}</span>
                  </div>

                  <h3 className="relative mt-5 text-[16.5px] font-medium tracking-[-0.02em]">{skill.name}</h3>
                  <p className="relative mt-1.5 text-[12.5px] leading-relaxed text-muted">{skill.note}</p>

                  <div className="relative mt-4 flex items-center justify-between border-t border-line pt-3">
                    <span className="mono text-[9px] uppercase tracking-[0.12em] text-faint">{skill.where}</span>
                    <span className="mono text-[9px] uppercase tracking-[0.12em] text-accent/80">0{i + 1}</span>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
          {stack.map((group) => (
            <div key={group.title} className="flex items-center gap-2">
              <span className="mono text-[10px] uppercase tracking-[0.12em] text-fg/70">{group.title}</span>
              <span className="text-[11.5px] text-faint">{group.items.length} tools</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ work */

function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24 pt-24 sm:pt-32">
      <SectionHead index="03" title="Selected work" aside="Four projects, documented" />

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="max-w-[48ch] text-pretty text-[19px] leading-[1.45] text-fg sm:text-[23px]">
            Infrastructure and interface work, each with a full write-up of what was built and what broke first.
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <a
            href={site.socials[1].href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg"
          >
            <GithubMark className="size-4" />
            Repositories on GitHub
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} delay={(i % 2) * 0.06} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <Tilt max={1.8}>
        <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface transition-colors duration-500 hover:border-tint/20">
          <Link to={`/work/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={`Read the ${project.title} case study`}>
            <img
              src={project.thumb}
              alt=""
              loading="lazy"
              decoding="async"
              width={1392}
              height={752}
              className="img-drift size-full object-cover opacity-85 transition-opacity duration-700 group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-tint/15 bg-black/45 px-2.5 py-1 backdrop-blur">
                              <span className="mono text-[9px] uppercase tracking-[0.14em] text-white/85">
                {project.index} / {project.kind}
              </span>
            </span>
            <span className="absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full border border-tint/20 bg-black/40 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display max-w-[24ch] text-[22px] leading-[1.12] tracking-[-0.03em] sm:text-[26px]">
                <Link to={`/work/${project.slug}`} className="transition-colors hover:text-accent">
                  {project.title}
                </Link>
              </h3>
              <span className="mono shrink-0 pt-1.5 text-[10.5px] text-faint">{project.year}</span>
            </div>

            <p className="mt-3 max-w-[56ch] text-[13px] leading-relaxed text-muted">{project.summary}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2 pt-6">
              <Link
                to={`/work/${project.slug}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-tint/[0.06] px-4 text-[12px] font-medium text-fg transition-colors hover:bg-tint/[0.11]"
              >
                Case study
                <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={site.socials[1].href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-4 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <GithubMark className="size-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </article>
      </Tilt>
    </Reveal>
  )
}

/* --------------------------------------------------------------- process */

function Process() {
  return (
    <section id="process" className="scroll-mt-24 pt-24 sm:pt-32">
      <SectionHead index="04" title="How I build" aside="Parallel agents, one reviewer" />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
        <Reveal>
          <p className="max-w-[26ch] text-pretty text-[19px] leading-[1.45] text-fg sm:text-[24px]">
            I run coding agents in parallel, then review every line before it ships.
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="max-w-[54ch] text-[13.5px] leading-relaxed text-muted">
            One agent plans the structure, one writes it, one verifies contrast, links and the build, and the deploy
            step only runs once those checks pass. The session below is a short sketch of that loop — the same loop
            that built this site.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-8">
        <AgentBuild />
      </Reveal>

      <Reveal delay={0.12} className="mt-7">
        <dl className="grid gap-6 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {[
            ['Plan', 'Scope, layout and the content model, before any code exists.'],
            ['Build', 'Components, styles and motion, written in parallel passes.'],
            ['Verify', 'Types, build output, contrast and every link, on the rendered page.'],
            ['Ship', 'Preview, production, and the link that goes on the résumé.'],
          ].map(([term, detail]) => (
            <div key={term}>
              <dt className="mono text-[10px] uppercase tracking-[0.14em] text-accent">{term}</dt>
              <dd className="mt-2 text-[12.5px] leading-snug text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------- education */

const TIMELINE = [
  ...education.map((entry) => ({ ...entry, tag: entry.period === 'In progress' ? 'Current' : 'Completed' })),
  {
    period: '2025 — present',
    title: 'Independent infrastructure labs',
    place: 'Self-directed · Pune',
    detail:
      'Docker, AWS and Jenkins labs built and documented outside coursework, alongside four certifications. Practice, not employment — every project above links to its write-up.',
    tag: 'Self-directed',
  },
]

function Education() {
  return (
    <section id="education" className="scroll-mt-24 pt-24 sm:pt-32">
      <SectionHead index="05" title="Education & experience" aside="2024 — present" />

      <div className="mt-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="max-w-[36ch] text-pretty text-[19px] leading-[1.5] text-fg sm:text-[23px]">
              A business degree, a computer-applications master&apos;s in progress, and a lab built in the gaps
              between them.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-8">
            <p className="label">Certifications &amp; self-learning</p>
            <ul className="mt-4">
              {certifications.map((cert, i) => (
                <li key={cert.title} className="border-t border-line py-3.5">
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-[10px] text-faint">0{i + 1}</span>
                    <p className="flex-1 text-[13px] leading-snug text-fg/85">{cert.title}</p>
                    <span className="mono shrink-0 text-[10.5px] text-faint">{cert.year}</span>
                  </div>
                  <p className="mt-1 pl-[26px] text-[11.5px] text-muted">{cert.source}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="mt-7">
            <p className="label">Languages</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {languages.map((language) => (
                <div key={language.name}>
                  <p className="text-[12.5px] text-fg">{language.name}</p>
                  <p className="text-[11px] text-faint">{language.level}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <ol className="relative">
          <span
            aria-hidden
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/70 via-line-strong to-transparent"
          />
          {TIMELINE.map((entry, i) => (
            <li key={entry.title} className="relative pb-11 pl-8 last:pb-0">
              <span className="absolute left-0 top-1.5 flex size-[15px] items-center justify-center rounded-full border border-line-strong bg-bg">
                <span
                  className={
                    entry.tag === 'Current'
                      ? 'size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--glow)/0.9)]'
                      : 'size-1.5 rounded-full bg-line-strong'
                  }
                />
              </span>

              <Reveal delay={i * 0.06}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="mono text-[10px] uppercase tracking-[0.12em] text-accent">{entry.period}</span>
                  <span className="rounded-full border border-line px-2 py-0.5 text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    {entry.tag}
                  </span>
                </div>

                <h3 className="mt-2.5 text-[18px] font-medium leading-snug tracking-[-0.02em] sm:text-[20px]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-[12.5px] text-fg/65">{entry.place}</p>
                <p className="mt-2.5 max-w-[52ch] text-[13px] leading-relaxed text-muted">{entry.detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- contact */

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'opened' | 'error'>('idle')
  const [notice, setNotice] = useState('')

  const field =
    'w-full rounded-xl border border-tint/10 bg-tint/[0.025] px-3.5 py-3 text-[13px] text-fg placeholder:text-faint outline-none transition-colors focus:border-accent/60 focus:bg-tint/[0.04]'

  const update =
    (key: 'name' | 'email' | 'message') =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFields((current) => ({ ...current, [key]: event.target.value }))

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      setStatus('error')
      setNotice('Add your name, a working email and a message of at least 10 characters.')
      return
    }

    // The site has no server or database. This opens the visitor's email app
    // with the message filled in, addressed to Rushikesh.
    const subject = `Portfolio message from ${name}`
    const body = `${message}\n\n— ${name}\n${email}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setStatus('opened')
    setNotice('Your email app opened with the message ready. Press Send there to deliver it.')
  }

  return (
    <form onSubmit={send} className="rounded-[20px] border border-line bg-bg/40 p-5 backdrop-blur-sm sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="label">Send a message</p>
        <p
          aria-live="polite"
          className={`text-[11.5px] ${status === 'error' ? 'text-danger' : 'text-faint'}`}
        >
          {status === 'idle' && 'Name, email and a message — that is all I need.'}
          {status === 'opened' && notice}
          {status === 'error' && notice}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="label">Name</span>
          <input
            className={`mt-1.5 ${field}`}
            name="name"
            value={fields.name}
            onChange={update('name')}
            maxLength={80}
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>

        <label className="block">
          <span className="label">Email</span>
          <input
            className={`mt-1.5 ${field}`}
            name="email"
            type="email"
            value={fields.email}
            onChange={update('email')}
            maxLength={160}
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="label">Message</span>
          <textarea
            className={`mt-1.5 resize-y ${field}`}
            name="message"
            value={fields.message}
            onChange={update('message')}
            maxLength={2000}
            rows={4}
            placeholder="The role, the team, or the question you have."
            required
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
          <p className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
            Opens your email app · nothing is stored on this site
          </p>
          <button
            type="submit"
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-fg px-5 text-[12.5px] font-medium text-bg transition-all hover:bg-accent hover:text-on-accent"
          >
            Send message
            <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </form>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 pt-24 sm:pt-32">
      <div className="gradient-edge relative overflow-hidden rounded-[26px] sm:rounded-[32px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-32 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.22),transparent_66%)] blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 right-[-10%] size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(var(--glow2)/0.14),transparent_66%)] blur-2xl"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

        <div className="relative px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
          <p className="mono text-[10px] uppercase tracking-[0.16em] text-faint">06 / Contact</p>

          <div className="mt-5 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <h2 className="font-display max-w-[16ch] text-balance text-[clamp(32px,5vw,58px)] leading-[1.02]">
                Let&apos;s build something <span className="text-violet-gradient">worth shipping.</span>
              </h2>
              <p className="mt-5 max-w-[44ch] text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
                Open to Cloud, DevOps and software roles. The fastest way to reach me is email — I reply to every
                genuine message, usually within a day.
              </p>

              <div className="mt-8 flex flex-col gap-2.5">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-tint/10 bg-tint/[0.035] px-4 py-3.5 transition-colors hover:border-accent/40 hover:bg-tint/[0.06]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-tint/10 bg-tint/[0.04] text-accent">
                      <Mail className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="label block">Email</span>
                      <span className="mt-1 block break-all text-[13px] font-medium text-fg">{site.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </a>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={site.socials[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-tint/10 bg-tint/[0.025] px-4 py-3 transition-colors hover:border-tint/20"
                  >
                    <LinkedinMark className="size-4 text-muted" />
                    <span>
                      <span className="label block">LinkedIn</span>
                      <span className="mt-1 block text-[12px] text-fg/85">rushikesh-shinde</span>
                    </span>
                  </a>
                  <a
                    href={site.socials[1].href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-tint/10 bg-tint/[0.025] px-4 py-3 transition-colors hover:border-tint/20"
                  >
                    <GithubMark className="size-4 text-muted" />
                    <span>
                      <span className="label block">GitHub</span>
                      <span className="mt-1 block truncate text-[12px] text-fg/85">{site.socials[1].handle}</span>
                    </span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 pt-1 text-[11.5px] text-faint">
                  <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-1.5 hover:text-fg">
                    <Phone className="size-3" />
                    {site.phone}
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3" />
                    {site.location}
                  </span>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
