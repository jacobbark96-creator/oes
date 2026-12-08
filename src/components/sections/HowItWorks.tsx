import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ClipboardList,
  Search,
  Lightbulb,
  Handshake,
  Scale,
  Wrench,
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
    icon: Handshake,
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

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-bg-grey py-14 md:py-16 lg:py-20">
      {/* Ambient accents */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-8 h-80 w-80 rounded-full bg-emerald/5 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-primary-navy/5 blur-3xl" />

      <div className="container relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Intro */}
          <div className="lg:sticky lg:top-28">
            <span className="inline-flex items-center rounded-full border border-emerald/20 bg-emerald-light/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald">
              How it works
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-primary-navy md:text-4xl">
              A clear path from enquiry to installation
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
              We guide you through every step—from assessing your needs to finding the right trusted installation partner.
            </p>
            <a
              href="/eligibility"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald px-7 py-3.5 text-base font-semibold text-white shadow-soft transition-all hover:bg-emerald/90 hover:shadow-lg hover:shadow-emerald/25"
            >
              Check My Eligibility
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Timeline */}
          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-6 top-4 w-px bg-gradient-to-b from-emerald/50 via-slate-200 to-transparent"
            />

            {steps.map((step, index) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group relative flex gap-5 pb-4 last:pb-0"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-emerald/25 bg-white text-sm font-bold text-emerald shadow-sm transition-colors duration-300 group-hover:border-emerald group-hover:bg-emerald group-hover:text-white">
                  {step.num}
                </div>

                <div className="flex-1 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-emerald/30 group-hover:shadow-[0_12px_28px_-16px_rgba(15,23,42,0.35)]">
                  <div className="flex items-center gap-2.5">
                    <step.icon size={18} className="shrink-0 text-emerald" />
                    <h3 className="text-base font-bold tracking-tight text-primary-navy md:text-lg">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                    {step.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
