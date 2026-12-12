import type { ReactNode } from 'react';
import { skillIcons } from '@/lib/skillIcons';

/**
 * Shared marks for the stack tiles and project cards.
 *
 * Brand logos come from simple-icons as filled path data. The concepts that
 * have no logo of their own are drawn here as line glyphs in the same 24 box
 * and 1.7 stroke, so they sit at the same optical weight as the filled marks
 * when both render at 16px.
 */
const glyphs: Record<string, ReactNode> = {
  // Request out, response back.
  'REST APIs': (
    <>
      <path d="M4 9h11.5m0 0-3-3m3 3-3 3" />
      <path d="M20 15H8.5m0 0 3-3m-3 3 3 3" />
    </>
  ),
  // Open book for research.
  'LLM research': (
    <path d="M12 6.5C9.5 4.3 6.2 4.2 3 5.5v13c3.2-1.3 6.5-1.2 9 1 2.5-2.2 5.8-2.3 9-1v-13c-3.2-1.3-6.5-1.2-9 1Zm0 0v13" />
  ),
  // Database cylinder.
  SQL: (
    <>
      <ellipse cx="12" cy="6.2" rx="6.8" ry="2.6" />
      <path d="M5.2 6.2v11.6c0 1.44 3.04 2.6 6.8 2.6s6.8-1.16 6.8-2.6V6.2" />
      <path d="M5.2 12c0 1.44 3.04 2.6 6.8 2.6s6.8-1.16 6.8-2.6" />
    </>
  ),
  // Two endpoints holding a connection open.
  WebSockets: (
    <>
      <circle cx="6.6" cy="17.4" r="2.7" />
      <circle cx="17.4" cy="6.6" r="2.7" />
      <path d="M8.6 15.4 15.4 8.6" />
    </>
  ),
  // One block composed of two.
  'Component architecture': (
    <>
      <rect x="8.6" y="3" width="6.8" height="4.6" rx="1.4" />
      <rect x="3" y="15.4" width="6.8" height="4.6" rx="1.4" />
      <rect x="14.2" y="15.4" width="6.8" height="4.6" rx="1.4" />
      <path d="M12 7.6v4.4M6.4 15.4V12h11.2v3.4" />
    </>
  ),
  // The loop.
  'Agile / SDLC': (
    <>
      <path d="M12 5A7 7 0 1 1 5.24 10.19" />
      <path d="M6.23 13.44 5.24 10.19 2.75 12.51" />
    </>
  ),
  // A tree.
  'Data structures & algorithms': (
    <>
      <circle cx="12" cy="5.2" r="2.4" />
      <circle cx="5.8" cy="18.4" r="2.4" />
      <circle cx="18.2" cy="18.4" r="2.4" />
      <path d="M12 7.6v3.2M10.4 10.8h3.2M5.8 15.9v-1.9h12.4v1.9" />
    </>
  ),
  // A neutral cloud, deliberately not the AWS mark.
  AWS: <path d="M7.6 18h8.9a3.3 3.3 0 0 0 .3-6.58 4.9 4.9 0 0 0-9.3-1.3A3.9 3.9 0 0 0 7.6 18Z" />,
  // Zustand's bear, drawn to the same weight rather than pasting the
  // detailed illustrated logo, which turns to mush at 16px.
  Zustand: (
    <>
      <circle cx="12" cy="12.6" r="6.6" />
      <circle cx="6.9" cy="6.9" r="2.2" />
      <circle cx="17.1" cy="6.9" r="2.2" />
      <circle cx="9.7" cy="11.4" r="0.95" fill="currentColor" stroke="none" />
      <circle cx="14.3" cy="11.4" r="0.95" fill="currentColor" stroke="none" />
    </>
  ),
};

const aliases: Record<string, string> = { Tailwind: 'Tailwind CSS', REST: 'REST APIs' };

export default function SkillIcon({ name, small = false }: { name: string; small?: boolean }) {
  const key = aliases[name] ?? name;
  const sizeClass = small ? 'size-3 shrink-0' : 'size-4 shrink-0';
  const path = skillIcons[key];
  if (path) {
    return (
      <svg viewBox="0 0 24 24" className={sizeClass} fill="currentColor" aria-hidden>
        <path d={path} />
      </svg>
    );
  }

  const glyph = glyphs[key];
  if (glyph) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={sizeClass}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {glyph}
      </svg>
    );
  }

  return <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-40" aria-hidden />;
}
