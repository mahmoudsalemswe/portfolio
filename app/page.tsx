import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { certs, links, projects, roles, stack } from '@/lib/data';
import { skillIcons } from '@/lib/skillIcons';

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="mono-label text-accent">{index}</span>
      <h2 className="text-2xl font-medium tracking-[-0.03em] text-ink sm:text-[2rem]">{title}</h2>
    </div>
  );
}

export default function Page() {
  return (
    <main id="top">
      <Nav />
      <Hero />

      <div className="shell">
        <div className="rule" />
      </div>

      {/* Work */}
      <section id="work" className="shell scroll-mt-20 py-20 sm:py-28">
        <Reveal>
          <SectionHead index="01" title="Selected work" />
          <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted">
            Four builds that cover the range: server-rendered product frontends, an
            analytics platform with a real backend, and a site for an LLM research company.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 70}>
              <article className="group flex h-full flex-col rounded-xl border border-white/[0.07] bg-surface p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7">
                <div className="mb-5 overflow-hidden rounded-lg border border-white/[0.08] bg-black/40">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1024}
                    height={576}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-medium tracking-[-0.02em] text-ink">{project.name}</h3>
                  <span className="mono-label pt-1">{String(i + 1).padStart(2, '0')}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">{project.blurb}</p>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/[0.09] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-7 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors duration-300 group-hover:text-accent"
                >
                  {project.linkLabel}
                  <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    &#8599;
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="shell scroll-mt-20 py-20 sm:py-28">
        <Reveal>
          <SectionHead index="02" title="Experience" />
        </Reveal>

        <div className="mt-12 border-t border-white/[0.07]">
          {roles.map((role, i) => (
            <Reveal key={role.title + role.org} delay={i * 60}>
              <div className="grid gap-2 border-b border-white/[0.07] py-7 sm:grid-cols-12 sm:gap-6">
                <p className="mono-label sm:col-span-3">{role.period}</p>
                <div className="sm:col-span-5">
                  <h3 className="text-base font-medium tracking-[-0.01em] text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {role.org} <span className="text-white/20">/</span> {role.place}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted sm:col-span-4">{role.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="shell scroll-mt-20 py-20 sm:py-28">
        <Reveal>
          <SectionHead index="03" title="Stack" />
        </Reveal>

        <div className="mt-12 space-y-10">
          {stack.map((group, i) => (
            <Reveal key={group.group} delay={i * 60}>
              <div>
                <h3 className="mono-label flex items-center gap-2 text-ink">
                  <span className="inline-block h-1 w-1 rounded-full bg-accent" aria-hidden />
                  {group.group}
                </h3>
                <ul className="stack-tiles mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-4 sm:grid-cols-3 lg:grid-cols-5">
                  {group.items.map((item, itemIndex) => {
                    const path = skillIcons[item];
                    return (
                      <li key={item} style={{ transitionDelay: `${itemIndex * 35}ms` }}>
                        <div className="flex h-full min-h-[56px] items-center gap-2.5 rounded-lg border border-white/[0.07] bg-surface px-3 py-2.5 text-muted transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.03] hover:text-accent">
                          {path ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4 shrink-0"
                              fill="currentColor"
                              aria-hidden
                            >
                              <path d={path} />
                            </svg>
                          ) : (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-40"
                              aria-hidden
                            />
                          )}
                          <span className="text-[13px] leading-tight">{item}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="shell scroll-mt-20 py-20 sm:py-28">
        <Reveal>
          <SectionHead index="04" title="Certifications" />
        </Reveal>

        <div className="mt-12 border-t border-white/[0.07]">
          {certs.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 60}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.07] py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-base font-medium text-ink">{cert.name}</h3>
                  <span className="text-sm text-muted">{cert.issuer}</span>
                </div>
                <span className="mono-label">{cert.date}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="shell scroll-mt-20 py-20 pb-24 sm:py-28">
        <Reveal>
          <SectionHead index="05" title="Contact" />
          <p className="mt-6 max-w-[44ch] text-[1.6rem] leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.2rem]">
            Building something and need someone who ships, or teaching a team that wants to?
          </p>
          <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted">
            I read every message. Send one below, or email me directly.
          </p>

          <ContactForm />

          <p className="mt-6 text-sm text-muted">
            Prefer email?{' '}
            <a
              href={`mailto:${links.email}`}
              className="inline-block break-words text-ink underline decoration-white/20 underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
            >
              {links.email}
            </a>
          </p>

          <div className="mt-14 grid gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-3">
            {[
              { label: 'GitHub', value: 'github.com/MahmoudElhefnawyy', href: links.github },
              { label: 'LinkedIn', value: 'linkedin.com/in/mahmoud-elhefnawy', href: links.linkedin },
              { label: 'LeetCode', value: 'leetcode.com/u/Mahmoud_Elhefnawy', href: links.leetcode },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group block"
              >
                <span className="mono-label block">{item.label}</span>
                <span className="mt-2 flex items-center gap-1.5 break-all text-sm text-muted transition-colors duration-300 group-hover:text-accent">
                  {item.value}
                  <span aria-hidden className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    &#8599;
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-white/[0.06]">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-7">
          <p className="mono-label">Mahmoud Mohamed &copy; 2026</p>
          <p className="mono-label">Next.js / Tailwind / React Three Fiber</p>
        </div>
      </footer>
    </main>
  );
}
