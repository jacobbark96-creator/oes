import React from 'react';
import { ArrowRight, TrendingDown, PoundSterling, Clock, BadgeCheck, Quote } from 'lucide-react';

const stats = [
  { icon: TrendingDown, value: '26.1%', label: 'Reduction in energy costs' },
  { icon: PoundSterling, value: '£5,000', label: 'Saved every year' },
  { icon: Clock, value: '7 days', label: 'From start to switch' },
  { icon: BadgeCheck, value: '£0', label: 'Cost to the business' },
];

export const Testimonials: React.FC = () => {
  return (
    <section id="results" className="relative bg-bg-grey py-14 md:py-16 lg:py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-primary-navy md:text-4xl lg:text-[3.05rem]">
            Real results, not just promises
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            A recent example of what independent advice and the right partner can achieve.
          </p>
        </div>

        <div className="overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white shadow-[0_30px_90px_-40px_rgba(14,35,65,0.28)]">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-8 md:p-12 lg:p-14">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-emerald">Case study</p>
              <h3 className="mb-5 text-2xl font-bold leading-tight tracking-tight text-primary-navy md:text-3xl">
                How The Jolly Potters cut energy costs by 26% in seven days
              </h3>
              <p className="mb-6 leading-relaxed text-slate-600">
                The Jolly Potters, a popular pub in Castle Donington, was facing an anticipated 26% rise in energy bills.
                Working with Open Energy and our partner CloseCooper Renewables, owner Laura secured a new agreement in
                just one week — with no cost to the business.
              </p>

              <blockquote className="mb-8 rounded-2xl border-l-4 border-emerald bg-bg-grey p-5">
                <Quote size={22} className="mb-2 text-emerald" />
                <p className="text-[15px] italic leading-relaxed text-slate-700">
                  "We never charge a business to complete an assessment or a switch. Our main objective is to ensure
                  businesses aren't paying more than they need to for their energy."
                </p>
                <footer className="mt-3 text-sm font-semibold text-primary-navy">The Open Energy Team</footer>
              </blockquote>

              <a
                href="/blog/derby-pub-saves-25-percent-on-energy-bills"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald/20 transition-colors hover:bg-emerald/90"
              >
                Read the full story
                <ArrowRight size={20} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-px border-t border-slate-200 bg-slate-200 lg:border-l lg:border-t-0">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="bg-white p-8 text-center md:p-10">
                  <Icon size={26} className="mx-auto mb-4 text-emerald" />
                  <p className="text-3xl font-bold tracking-tight text-primary-navy md:text-4xl">{value}</p>
                  <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
