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
    <section id="results" className="relative bg-white py-12 md:py-14 lg:py-16">
      <div className="container">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald/20 bg-emerald-light/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald">
            Case study
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-primary-navy md:text-3xl">
            Real results, not just promises
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A recent example of what independent advice and the right partner can achieve.
          </p>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_40px_100px_-50px_rgba(14,35,65,0.45)]">
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative min-h-[220px] overflow-hidden md:min-h-[260px]">
              <img
                src="/derby-pub-saves-25-percent-on-energy-bills/image.png"
                alt="The Jolly Potters pub in Castle Donington"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/90 via-primary-navy/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="text-base font-bold text-white">The Jolly Potters</p>
                <p className="mt-0.5 text-sm text-white/70">Castle Donington · with CloseCooper Renewables</p>
              </div>
            </div>

            {/* Story */}
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-bold leading-tight tracking-tight text-primary-navy md:text-2xl">
                How The Jolly Potters cut energy costs by 26% in seven days
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                The Jolly Potters, a popular pub in Castle Donington, was facing an anticipated 26% rise in energy bills.
                Working with Open Energy and our partner CloseCooper Renewables, owner Laura secured a new agreement in
                just one week — with no cost to the business.
              </p>

              <blockquote className="mt-5 rounded-2xl border-l-4 border-emerald bg-bg-grey p-4">
                <Quote size={18} className="mb-2 text-emerald" />
                <p className="text-sm italic leading-relaxed text-slate-700">
                  "We never charge a business to complete an assessment or a switch. Our main objective is to ensure
                  businesses aren't paying more than they need to for their energy."
                </p>
                <footer className="mt-2.5 text-xs font-semibold text-primary-navy">The Open Energy Team</footer>
              </blockquote>

              <a
                href="/blog/derby-pub-saves-25-percent-on-energy-bills"
                className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-emerald px-5 py-3 text-sm font-semibold text-white transition-all shadow-[0_14px_34px_-12px_rgba(26,174,99,0.65)] hover:bg-emerald/90 hover:shadow-[0_18px_40px_-12px_rgba(26,174,99,0.75)]"
              >
                Read the full story
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Stat strip */}
          <div className="grid grid-cols-2 gap-px border-t border-slate-200 bg-slate-200 md:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="bg-white p-4 text-center md:p-6">
                <Icon size={20} className="mx-auto mb-2 text-emerald" />
                <p className="text-lg font-bold tracking-tight text-primary-navy md:text-2xl">{value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
