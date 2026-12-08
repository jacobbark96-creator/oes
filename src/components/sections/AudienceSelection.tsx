import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Key, ArrowRight } from 'lucide-react';

type Audience = {
  id: string;
  title: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  description: string;
  cta: string;
  link: string;
  color: string;
  iconColor: string;
  iconBg: string;
  accent: string;
  button: string;
  callout?: { title: string; cta: string; href: string };
};

const audiences: Audience[] = [
  {
    id: 'business',
    title: 'I\'m a Business',
    icon: Building2,
    description: 'Commercial energy solutions, solar, battery storage, energy efficiency and funding.',
    cta: 'Explore Business Solutions',
    link: '/commercial-solar',
    color: 'from-blue-50 to-blue-100/60',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100',
    accent: 'from-blue-400 to-blue-600',
    button: 'bg-blue-600 text-white hover:bg-blue-700'
  },
  {
    id: 'homeowner',
    title: 'I\'m a Homeowner',
    icon: Home,
    description: 'Solar, heating, insulation, energy efficiency and available funding.',
    cta: 'Explore Home Solutions',
    link: '/#homeowners',
    color: 'from-emerald-50 to-emerald-100/60',
    iconColor: 'text-emerald',
    iconBg: 'bg-emerald-light',
    accent: 'from-emerald to-emerald-600',
    button: 'bg-emerald text-white hover:bg-emerald-600',
    callout: {
      title: 'Do you have a mortgage with Lloyds, Halifax or Barclays?',
      cta: 'Claim your up to £2,000 cashback. Find out how',
      href: '/eligibility?utm_source=internal&utm_medium=website&utm_campaign=mortgage_cashback'
    }
  },
  {
    id: 'landlord',
    title: 'I\'m a Landlord',
    icon: Key,
    description: 'Energy improvements, retrofit, compliance, funding and installer support.',
    cta: 'Explore Landlord Solutions',
    link: '/#landlords',
    color: 'from-orange-50 to-orange-100/60',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-100',
    accent: 'from-orange-400 to-orange-500',
    button: 'bg-orange-500 text-white hover:bg-orange-600'
  }
];

export const AudienceSelection: React.FC = () => {
  return (
    <section className="relative z-20 pt-12 pb-16">
      <div className="container">
        {/* Changed from strict grid to a flex container that acts as a horizontal carousel on mobile and a grid on desktop */}
        <div 
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:grid md:grid-cols-3 md:gap-6 py-4 -my-4 md:py-0 md:my-0 -mx-4 px-4 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden" 
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.id}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`w-[85vw] sm:w-[320px] md:w-auto shrink-0 md:shrink snap-center snap-always group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-gradient-to-br ${audience.color} p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-20px_rgba(15,23,42,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_1px_2px_rgba(15,23,42,0.05),0_28px_56px_-24px_rgba(15,23,42,0.4)]`}
            >
              {/* Colour accent strip */}
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${audience.accent}`} />
              {/* Soft corner glow */}
              <span aria-hidden="true" className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full ${audience.iconBg} opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-70`} />

              <div className="relative z-10 flex flex-col h-full">
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${audience.iconBg} ${audience.iconColor} ring-1 ring-inset ring-white/60 shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                  <audience.icon size={26} />
                </div>
                
                <h3 className="mb-2.5 text-xl font-bold tracking-tight text-primary-navy md:text-2xl">
                  {audience.title}
                </h3>
                
                <p className="mb-6 text-sm leading-relaxed text-slate-600 flex-grow">
                  {audience.description}
                </p>

                {audience.callout && (
                  <a
                    href={audience.callout.href}
                    className="mb-4 block rounded-2xl border border-emerald/25 bg-white/80 p-4 text-[13px] leading-relaxed shadow-sm transition-colors hover:border-emerald hover:bg-white"
                  >
                    <span className="block font-semibold text-primary-navy">
                      {audience.callout.title}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1 font-semibold text-emerald">
                      {audience.callout.cta}
                      <ArrowRight size={14} />
                    </span>
                  </a>
                )}
                
                <a
                  href={audience.link}
                  className={`mt-auto inline-flex items-center justify-between gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.98] ${audience.button}`}
                >
                  {audience.cta}
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
