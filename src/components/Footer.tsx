import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../content/data';
import { useRouter } from '../lib/router';

export function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Subscribed to The Green Letters.');
    setEmail('');
  };

  return (
    <footer className="bg-[#1B6B3A] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        {/* Top CTA Row */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-12 sm:flex-row sm:items-center">
          <h2 className="font-display max-w-lg text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Be part of youth-led change across Nigeria.
          </h2>
          <a
            href="/get-involved"
            onClick={(e) => {
              e.preventDefault();
              navigate('/get-involved');
            }}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#1B6B3A] shadow-sm transition hover:bg-emerald-50"
          >
            Partner with us
          </a>
        </div>

        {/* Middle Links & Newsletter */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              {[
                { label: 'About us', to: '/about' },
                { label: 'What we do', to: '/what-we-do' },
                { label: 'Resources', to: '/resources' },
                { label: 'Get involved', to: '/get-involved' },
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.to);
                    }}
                    className="transition hover:text-[#A3F063]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Programmes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              <li>
                <a
                  href="/what-we-do#education-leadership"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/what-we-do#education-leadership');
                  }}
                  className="transition hover:text-[#A3F063]"
                >
                  Youth Activators Lab
                </a>
              </li>
              <li>
                <a
                  href="/what-we-do#employment-livelihoods"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/what-we-do#employment-livelihoods');
                  }}
                  className="transition hover:text-[#A3F063]"
                >
                  WorkRights Nigeria
                </a>
              </li>
              <li>
                <a
                  href="/what-we-do#active-citizenship"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/what-we-do#active-citizenship');
                  }}
                  className="transition hover:text-[#A3F063]"
                >
                  Youth Voice Naija
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              The Green Letters
            </h3>
            <p className="mt-3 text-xs text-emerald-100/80">
              Get our newsletter in your inbox
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex gap-2" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder-emerald-100/60 focus:border-[#A3F063] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#A3F063] px-3.5 py-2 text-xs font-bold text-[#0A2E26] transition hover:bg-[#8CE04B]"
              >
                Subscribe
              </button>
            </form>
            {status === 'error' && <p className="mt-1.5 text-xs text-rose-200">{message}</p>}
            {status === 'success' && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#A3F063]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                {message}
              </p>
            )}
          </div>

          <div className="col-span-1 md:col-span-2 md:col-start-9">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Follow
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              {SITE_CONFIG.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="transition hover:text-[#A3F063]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="transition hover:text-[#A3F063]">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="text-xs text-emerald-100/80">{SITE_CONFIG.officeAddress}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Oversized Brand Logo */}
      <div className="w-full overflow-hidden py-4">
        <img
          src="/images/ngyouthsdgs-logo.png"
          alt="NGYouthSDGs"
          className="block w-full object-contain brightness-0 invert"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        {/* Bottom Copyright */}
        <div className="mt-4 text-center text-xs text-emerald-100/80">
          {SITE_CONFIG.copyright}
        </div>
      </div>
    </footer>
  );
}
