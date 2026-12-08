import React from 'react';
import { ArrowRight, ShieldCheck, PoundSterling, MapPin } from 'lucide-react';
import { Wizard } from '../wizard/Wizard';

const trustPoints = [
  { icon: ShieldCheck, label: 'Independent & impartial advice' },
  { icon: PoundSterling, label: 'Funding-led recommendations' },
  { icon: MapPin, label: 'UK-wide installer network' },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-primary-dark">
      {/* Full-bleed background image */}
      <img
        src="/solar-hero.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Legibility overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark/95 via-primary-navy/80 to-primary-navy/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark/90 via-transparent to-primary-dark/50" />

      <div className="container relative pb-24 pt-32 md:pb-28 md:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Left: message + proof */}
          <div className="max-w-2xl">
            <h1 className="mb-5 text-[clamp(1.875rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Reduce your <span className="text-emerald">energy costs.</span> Without navigating it alone.
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Open Energy Services independently assesses your energy needs, identifies the solutions that could work for you, and connects you with trusted accredited partners across the UK.
            </p>

            {/* Recent result */}
            <a
              href="/blog/derby-pub-saves-25-percent-on-energy-bills"
              className="group mb-8 flex w-full max-w-md items-center gap-4 rounded-2xl border border-white/[0.12] bg-white/[0.06] p-3.5 backdrop-blur-md transition-all duration-200 hover:border-emerald/40 hover:bg-white/[0.12]"
            >
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                <img
                  src="/derby-pub-saves-25-percent-on-energy-bills/image.png"
                  alt="The Jolly Potters pub"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
                  </span>
                  Recent result
                </span>
                <span className="mt-1 block text-sm font-medium leading-snug text-white/85">
                  We just saved a pub <span className="font-bold text-white">26%</span> in less than a week
                </span>
              </span>
              <ArrowRight
                size={18}
                className="shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:text-emerald"
              />
            </a>

            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {trustPoints.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-white/75">
                  <Icon size={18} className="text-emerald" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: eligibility wizard */}
          <div
            id="eligibility-wizard"
            tabIndex={-1}
            className="w-full scroll-mt-28 outline-none lg:justify-self-end"
          >
            <Wizard inline />
          </div>
        </div>
      </div>
    </section>
  );
};
