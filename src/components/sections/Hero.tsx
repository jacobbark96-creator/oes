import React from 'react';
import { ArrowRight, Phone, ShieldCheck, PoundSterling, MapPin } from 'lucide-react';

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

      <div className="container relative py-36 md:py-40">
        <div className="max-w-3xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/85 backdrop-blur-sm">
            Independent Energy Consultancy
          </span>

          <h1 className="mb-6 text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
            Reduce your <span className="text-emerald">energy costs.</span> Without navigating it alone.
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-[1.15rem]">
            Open Energy Services independently assesses your energy needs, identifies the solutions that could work for you, and connects you with trusted accredited partners across the UK.
          </p>

          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex flex-col gap-2">
              <a
                href="/eligibility?utm_source=internal&utm_medium=website&utm_campaign=hero_cta"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald px-7 py-4 text-base font-semibold text-white shadow-lg shadow-emerald/25 transition-colors hover:bg-emerald/90"
              >
                Check My Eligibility
                <ArrowRight size={20} />
              </a>
              <p className="text-center text-xs font-medium text-white/70">
                Free • No obligation • Takes around 60 seconds
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:mb-6"
            >
              <Phone size={18} />
              Speak to an Energy Advisor
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-white/75">
                <Icon size={18} className="text-emerald" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
