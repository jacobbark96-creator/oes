import React from 'react';
import { ArrowRight, ShieldCheck, Coins, MapPin } from 'lucide-react';
import { Wizard } from '../wizard/Wizard';

const trustPoints = [
  { icon: ShieldCheck, title: 'Independent', subtitle: 'advice' },
  { icon: Coins, title: 'Funding-led', subtitle: 'recommendations' },
  { icon: MapPin, title: 'UK-wide', subtitle: 'installer network' },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative isolate w-full overflow-hidden bg-white">
      {/* Mobile hero photography: the same rooftop solar shot as the desktop
          background, as a full-bleed band sitting under the navbar with its
          bottom edge faded into the page instead of a sideways fade. */}
      <div className="relative w-full pt-16 md:hidden">
        <div className="relative h-[clamp(12rem,58vw,15rem)] w-full">
          <img
            src="/hero-solar.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="h-full w-full object-cover object-[50%_42%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% via-white/45 via-75% to-white" />
        </div>
      </div>

      {/* Residential solar photography, confined to the right and faded out
          towards the copy on the left. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[62%] lg:block">
        <img
          src="/hero-solar.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white from-0% via-white/60 via-[10%] to-white/0 to-[38%]" />
      </div>

      <div className="container relative pb-14 pt-6 md:pb-16 md:pt-32 lg:pb-24 lg:pt-40">
        <div className="grid items-stretch gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          {/* Left: message + proof */}
          <div className="flex min-w-0 flex-col justify-center">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-0.5 w-9 rounded-full bg-emerald" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">
                Independent Energy Advice
              </span>
            </div>

            <h1 className="text-[clamp(2.25rem,4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-primary-navy">
              Reduce your <span className="text-emerald">energy costs.</span>
              <br />
              Get the right advice.
            </h1>

            <p className="mt-6 max-w-[37rem] text-base leading-relaxed text-slate-600 sm:text-lg">
              Open Energy Services independently assesses your energy needs, identifies the solutions that could work for you, and connects you with trusted accredited partners across the UK.
            </p>

            {/* Recent result */}
            <a
              href="/blog/derby-pub-saves-25-percent-on-energy-bills"
              className="group mt-8 flex w-full max-w-[37rem] items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_18px_45px_-32px_rgba(14,35,65,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald/40 hover:shadow-[0_24px_50px_-32px_rgba(14,35,65,0.5)]"
            >
              <img
                src="/derby-pub-saves-25-percent-on-energy-bills/image.png"
                alt="The Jolly Potters pub"
                loading="lazy"
                className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full object-cover"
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

            {/* Trust points — kept off the mobile layout to shorten the hero */}
            <ul className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-4 md:flex">
              {trustPoints.map(({ icon: Icon, title, subtitle }, index) => (
                <li
                  key={title}
                  className={`flex items-center gap-3 ${
                    index > 0 ? 'sm:border-l sm:border-slate-200 sm:pl-6' : ''
                  }`}
                >
                  <Icon size={26} strokeWidth={1.75} className="shrink-0 text-emerald" />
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
            className="w-full min-w-0 scroll-mt-32 outline-none lg:justify-self-end"
          >
            <Wizard inline />
          </div>
        </div>
      </div>
    </section>
  );
};
