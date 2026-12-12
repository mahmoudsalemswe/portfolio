'use client';

import { useState } from 'react';
import { links } from '@/lib/data';

const ENDPOINT = `https://formsubmit.co/ajax/${links.email}`;

type Status = 'idle' | 'sending' | 'sent' | 'invalid' | 'error';

const fieldClass =
  'mt-2 w-full rounded-lg border border-white/[0.09] bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors duration-300 focus:border-accent/50 focus:outline-none';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus('invalid');
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Portfolio message from ${name}`,
          _template: 'table',
          _captcha: 'false',
          _honey: String(data.get('_honey') ?? ''),
        }),
      });

      const body = await response.json().catch(() => null);

      if (!response.ok || !body || String(body.success) !== 'true') {
        throw new Error('submit failed');
      }

      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-10 grid max-w-[640px] gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="mono-label">
          Name
        </label>
        <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="email" className="mono-label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className={fieldClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mono-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="What are you building, and what do you need?"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          aria-busy={status === 'sending'}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0B] transition-opacity duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' && <span aria-hidden className="cf-spinner" />}
          {status === 'sending' ? 'Sending' : 'Send message'}
          {status !== 'sending' && (
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5">
              &#8599;
            </span>
          )}
        </button>

        <p aria-live="polite" className="text-sm leading-relaxed">
          {status === 'idle' && <span className="text-muted">Goes straight to my inbox.</span>}
          {status === 'sending' && <span className="text-muted">Sending it now.</span>}
          {status === 'sent' && <span className="text-accent">Sent. I will reply from my own address.</span>}
          {status === 'invalid' && (
            <span className="text-[#FF9B8A]">Name, email and a message, all three.</span>
          )}
          {status === 'error' && (
            <span className="text-[#FF9B8A]">
              That did not go through.{' '}
              <a
                href={`mailto:${links.email}`}
                className="text-ink underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
              >
                Email me instead
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
