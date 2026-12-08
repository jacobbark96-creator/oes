import React from 'react';
import { ArrowRight, ShieldCheck, PoundSterling, MapPin } from 'lucide-react';
import { Wizard } from '../wizard/Wizard';

const trustPoints = [
  { icon: ShieldCheck, title: 'Independent', subtitle: 'advice' },
  { icon: PoundSterling, title: 'Funding-led', subtitle: 'recommendations' },
  { icon: MapPin, title: 'UK-wide', subtitle: 'installer network' },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative isolate w-full overflow-hidden bg-white">
      {/* Background photo (right side) */}
      <img
        src="/solar-hero.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Mobile: strong white veil so the copy stays legible */}
      <div className="absolute inset-0 -z-10 bg-white/85 lg:hidden" />

      {/* Desktop: white on the left, fading to a clear photo around the halfway point */}
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-white from-30% via-white/60 via-50% to-white/0 to-65% lg:block" />

      <div className="container relative pb-10 pt-28 md:pb-14 md:pt-36">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Left: message + proof */}
          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-0.5 w-8 rounded-full bg-emerald" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">
                Independent Energy Advice
              </span>
            </div>

            <h1 className="text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-primary-navy">
              Reduce your <span className="text-emerald">energy costs.</span>
              <br />
              Get the right advice.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              Open Energy Services independently assesses your energy needs, identifies the solutions that could work for you, and connects you with trusted accredited partners across the UK.
            </p>

            {/* Recent result */}
            <a
              href="/blog/derby-pub-saves-25-percent-on-energy-bills"
              className="group mt-8 flex w-full max-w-md items-center gap-4 rounded-2xl border border-slate-200 bg-white/85 p-3 shadow-[0_18px_45px_-30px_rgba(14,35,65,0.5)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald/40 hover:shadow-[0_24px_50px_-30px_rgba(14,35,65,0.55)]"
            >
              <img
                src="/derby-pub-saves-25-percent-on-energy-bills/image.png"
                alt="The Jolly Potters pub"
                loading="lazy"
                className="h-14 w-14 shrink-0 rounded-full object-cover"
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
                  </span>
                  Recent result
                </span>
                <span className="mt-1 block text-sm font-medium leading-snug text-primary-navy">
                  We helped a pub reduce its energy costs by <span className="font-bold">26%</span> in less than a week.
                </span>
              </span>
              <span className="mx-1 hidden h-10 w-px bg-slate-200 sm:block" />
              <ArrowRight
                size={20}
                className="shrink-0 text-emerald transition-transform group-hover:translate-x-0.5"
              />
            </a>

            {/* Trust points */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              {trustPoints.map(({ icon: Icon, title, subtitle }, index) => (
                <li
                  key={title}
                  className={`flex items-center gap-3 ${
                    index > 0 ? 'sm:border-l sm:border-slate-200 sm:pl-8' : ''
                  }`}
                >
                  <Icon size={22} className="shrink-0 text-emerald" />
                  <span className="text-sm font-semibold leading-tight text-primary-navy">
                    {title}
                    <span className="block font-medium text-slate-500">{subtitle}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: eligibility wizard */}
          <div
            id="eligibility-wizard"
            tabIndex={-1}
            className="w-full scroll-mt-32 outline-none lg:justify-self-end"
          >
            <Wizard inline />
          </div>
        </div>
      </div>
    </section>
  );
};
