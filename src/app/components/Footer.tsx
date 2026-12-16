import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { nav, site } from '../../data/site'

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line sm:mt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="gradient-edge flex size-9 items-center justify-center rounded-[10px]">
                <span className="font-display text-[13px] text-fg">RS</span>
              </span>
              <span className="text-[16px] font-medium tracking-[-0.02em]">{site.fullName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-muted">
              {site.subtitle}. Based in {site.location}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={site.resume}
                download
                className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[12.5px] text-fg transition-colors hover:border-line-strong hover:bg-tint/[0.04]"
              >
                Download résumé
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[12.5px] text-fg transition-colors hover:border-line-strong hover:bg-tint/[0.04]"
              >
                Email me
              </a>
            </div>
          </div>

          <div>
            <p className="label">Sections</p>
            <ul className="mt-4 space-y-2 text-[13.5px]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="link-draw text-muted transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-[13.5px]">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-draw inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
                  >
                    {social.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
              <li>
                <a href={`tel:${site.phoneHref}`} className="mono text-muted transition-colors hover:text-fg">
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-[12px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="mono">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="mono hidden sm:block">React · TypeScript · Cloudflare</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
              aria-label="Back to top"
            >
              Back to top
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
