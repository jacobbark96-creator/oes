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
    color: 'from-blue-50 to-blue-100/50',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100'
  },
  {
    id: 'homeowner',
    title: 'I\'m a Homeowner',
    icon: Home,
    description: 'Solar, heating, insulation, energy efficiency and available funding.',
    cta: 'Explore Home Solutions',
    link: '/#homeowners',
    color: 'from-emerald-50 to-emerald-100/50',
    iconColor: 'text-emerald',
    iconBg: 'bg-emerald-light',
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
    color: 'from-orange-50 to-orange-100/50',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-100'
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
              className={`w-[85vw] sm:w-[320px] md:w-auto shrink-0 md:shrink snap-center snap-always group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/60 bg-gradient-to-br ${audience.color} p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${audience.iconBg} ${audience.iconColor} transition-transform group-hover:scale-110`}>
                  <audience.icon size={28} />
                </div>
                
                <h3 className="mb-3 text-2xl font-bold tracking-tight text-primary-navy">
                  {audience.title}
                </h3>
                
                <p className="mb-6 text-[15px] leading-relaxed text-slate-600 flex-grow">
                  {audience.description}
                </p>

                {audience.callout && (
                  <a
                    href={audience.callout.href}
                    className="mb-5 block rounded-2xl border border-emerald/25 bg-white/70 p-4 text-[13px] leading-relaxed shadow-sm transition-colors hover:border-emerald hover:bg-white"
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
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary-navy transition-colors group-hover:text-emerald mt-auto"
                >
                  {audience.cta}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
