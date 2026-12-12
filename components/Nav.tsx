import { links } from '@/lib/data';

const items = [
  { label: 'Work', href: '#work', mobile: true },
  { label: 'Experience', href: '#experience', mobile: false },
  { label: 'Stack', href: '#stack', mobile: false },
  { label: 'Contact', href: '#contact', mobile: true },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-bg/80 backdrop-blur-md">
      <div className="shell flex h-14 items-center justify-between">
        <a
          href="#top"
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent"
        >
          M. Ibrahim
        </a>
        <ul className="flex items-center gap-5 sm:gap-7">
          {items.map((item) => (
            <li key={item.href} className={item.mobile ? undefined : 'hidden sm:block'}>
              <a
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
