import { heroPortrait, links } from '@/lib/data';

export default function Hero() {
  return (
    <header className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="mono-label flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              <span>Cairo, Egypt</span>
              <span className="text-white/20" aria-hidden>
                /
              </span>
              <span>Software engineer</span>
            </p>

            <h1 className="mt-6 text-[2.6rem] font-medium leading-[0.98] tracking-[-0.045em] text-ink sm:text-6xl lg:text-[4.4rem]">
              Mahmoud
              <br />
              Mohamed
            </h1>

            <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
              I build production web apps with React, Next.js and Python, and I teach
              developers how to ship them.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border-b border-white/15 pb-1 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Selected work
                <span className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden>
                  &#8595;
                </span>
              </a>
              <a
                href={`mailto:${links.email}`}
                className="text-sm text-muted transition-colors duration-300 hover:text-ink"
              >
                {links.email}
              </a>
            </div>

            <div className="mono-label mt-11 space-y-2 leading-relaxed">
              <p>CS &amp; AI, Capital University &mdash; 2026</p>
              <p>Software engineer at Gerona</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:w-[min(100%,340px)]">
              <img
                src={heroPortrait.src}
                alt={heroPortrait.alt}
                width={heroPortrait.width}
                height={heroPortrait.height}
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full rounded-xl ring-1 ring-white/15"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
