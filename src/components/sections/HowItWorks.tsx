import React from 'react';
import {
  ArrowRight,
  ClipboardList,
  Search,
  Lightbulb,
  UserPlus,
  Scale,
  Wrench,
  ShieldCheck,
  Coins,
  Handshake,
} from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Tell us about your property',
    desc: 'We collect the basic information about your home, business or property.',
  },
  {
    num: '02',
    icon: Search,
    title: 'We assess your needs',
    desc: 'We look at your circumstances, energy usage and requirements.',
  },
  {
    num: '03',
    icon: Lightbulb,
    title: 'We identify your options',
    desc: 'We identify the energy solutions and funding opportunities that may be relevant.',
  },
  {
    num: '04',
    icon: UserPlus,
    title: 'We match you with trusted partners',
    desc: 'Where appropriate, we connect you with suitable accredited installation partners.',
  },
  {
    num: '05',
    icon: Scale,
    title: 'Compare your options',
    desc: 'You can understand the proposed solution, costs and available options before deciding.',
  },
  {
    num: '06',
    icon: Wrench,
    title: 'Get the work completed',
    desc: 'Your chosen installation partner handles the installation while OES helps guide the process.',
  },
];

const trustPoints = [
  { icon: ShieldCheck, label: 'Expert Guidance' },
  { icon: Coins, label: 'Access to Funding' },
  { icon: Handshake, label: 'Trusted Installers' },
];

// Soft masks so the photograph melts into the section background instead of
// ending on a hard rectangle: one gradient feathers the right edge, the other
// the bottom, and the two are intersected.
const PHOTO_MASK_X =
  'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.35) 78%, rgba(0,0,0,0) 100%)';
const PHOTO_MASK_Y =
  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.4) 86%, rgba(0,0,0,0) 100%)';
const PHOTO_MASK = `${PHOTO_MASK_X}, ${PHOTO_MASK_Y}`;

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-bg-grey py-10 md:py-14 2xl:py-20">
      <div className="mx-auto w-full max-w-[1450px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:gap-12 lg:grid-cols-[5fr_7fr] lg:gap-10 xl:gap-14">
          {/* Left: narrative, trust and call to action */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-emerald" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">
                How it works
              </span>
            </div>

            <h2 className="mt-5 text-[clamp(1.75rem,2.5vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-primary-navy">
              A clear path from enquiry to installation
              <span className="text-emerald">.</span>
            </h2>

            <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-slate-600 sm:text-base lg:text-[17px]">
              We guide you through every step, from assessing your needs to finding the right trusted installation partner.
            </p>

            <ul className="mt-7 flex flex-wrap items-center gap-x-3.5 gap-y-3.5">
              {trustPoints.map(({ icon: Icon, label }, index) => (
                <li
                  key={label}
                  className={`flex items-center gap-2.5 ${
                    index > 0 ? '2xl:border-l 2xl:border-slate-200 2xl:pl-4' : ''
                  }`}
                >
                  <Icon size={22} strokeWidth={1.75} className="shrink-0 text-emerald" />
                  <span className="text-[13px] font-semibold leading-tight text-primary-navy sm:text-sm">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="/eligibility"
              className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-emerald px-6 py-3 text-[15px] font-semibold text-white shadow-[0_16px_32px_-16px_rgba(26,174,99,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 motion-reduce:hover:translate-y-0"
            >
              Check My Eligibility
              <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            {/* Existing project photography, masked into the background */}
            <div className="relative mt-9 xl:mt-auto xl:pt-10">
              <img
                src="/solar-hero.jpg"
                alt="A modern UK home with rooftop solar panels"
                loading="lazy"
                className="h-[clamp(8.5rem,13vw,13rem)] w-full object-cover object-[50%_38%]"
                style={{
                  maskImage: PHOTO_MASK,
                  WebkitMaskImage: PHOTO_MASK,
                  maskComposite: 'intersect',
                  WebkitMaskComposite: 'source-in',
                }}
              />
            </div>
          </div>

          {/* Right: the six-step customer journey */}
          <ol className="relative">
            {steps.map((step, index) => (
              <li key={step.num} className="relative py-2.5 md:py-1.5 2xl:py-2.5">
                {/* Connector segments run from each marker to the next, so the
                    line stays centred on the markers whatever the card heights. */}
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 top-0 h-[calc(50%-0.875rem)] w-px -translate-x-1/2 bg-emerald/25 md:left-5 md:h-[calc(50%-1.25rem)]"
                  />
                )}
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3.5 h-[calc(50%-0.875rem)] w-px -translate-x-1/2 bg-emerald/25 md:left-5 md:h-[calc(50%-1.25rem)]"
                  />
                )}

                <span className="absolute left-3.5 top-1/2 z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-emerald text-[10px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(26,174,99,0.9)] md:left-5 md:h-10 md:w-10 md:text-[13px]">
                  {step.num}
                </span>

                {/* Mobile drops the card chrome for a lighter, shorter stepper;
                    tablet and desktop keep the white cards. */}
                <div className="ml-[2.25rem] flex items-start gap-2.5 md:ml-[3.75rem] md:gap-3.5 md:rounded-xl md:border md:border-slate-200 md:bg-white md:p-3.5 md:shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:transition-all md:duration-200 md:hover:-translate-y-0.5 md:hover:border-emerald/30 md:hover:shadow-[0_16px_34px_-22px_rgba(15,23,42,0.4)] md:motion-reduce:hover:translate-y-0 2xl:p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-light md:h-9 md:w-9">
                    <step.icon className="h-4 w-4 text-emerald md:h-[18px] md:w-[18px]" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-bold tracking-tight text-primary-navy md:text-[15px] 2xl:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-slate-500 md:mt-1 2xl:text-[15px]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
