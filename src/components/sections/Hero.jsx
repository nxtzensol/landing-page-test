'use client';

import Link from 'next/link';

export default function Hero({
  headline = 'Welcome to Our Site',
  subheadline = 'We provide amazing solutions that help your business grow and succeed.',
  ctaPrimaryText = 'Get Started',
  ctaPrimaryLink = '/contact',
  ctaSecondaryText = 'Learn More',
  ctaSecondaryLink = '/about',
}) {
  return (
    <section className="relative overflow-hidden px-4 py-18 md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.2),_transparent_32%),linear-gradient(135deg,_#06131d_0%,_#0b2230_45%,_#12384a_100%)]" />
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-teal-300/12 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-medium tracking-[0.18em] text-teal-100 uppercase backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-teal-300" />
            Analytics Platform for Modern Teams
          </div>

          <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-white md:text-7xl">
            {headline}
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-200 md:text-2xl">
          {subheadline}
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={ctaPrimaryLink}
              className="inline-flex min-w-52 items-center justify-center rounded-full bg-teal-400 px-8 py-4 text-base font-semibold text-slate-950 shadow-[0_20px_60px_rgba(45,212,191,0.28)] hover:-translate-y-0.5 hover:bg-teal-300"
            >
              {ctaPrimaryText}
            </Link>

            <Link
              href={ctaSecondaryLink}
              className="inline-flex min-w-52 items-center justify-center rounded-full border border-white/20 bg-white/8 px-8 py-4 text-base font-semibold text-white backdrop-blur hover:border-white/40 hover:bg-white/12"
            >
              {ctaSecondaryText}
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 text-left text-sm text-slate-200 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/6 px-5 py-4 backdrop-blur">
              <div className="text-2xl font-semibold text-white">5,000+</div>
              <div className="mt-1 text-slate-300">teams tracking product growth</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/6 px-5 py-4 backdrop-blur">
              <div className="text-2xl font-semibold text-white">99.9%</div>
              <div className="mt-1 text-slate-300">uptime for critical reporting</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/6 px-5 py-4 backdrop-blur">
              <div className="text-2xl font-semibold text-white">40%</div>
              <div className="mt-1 text-slate-300">faster insight-to-action cycles</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
