import React from 'react';
import { Sun, Battery, Settings, Wind, Flame, ClipboardList, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '../ui/SpotlightCard';

export const ServicesGrid: React.FC = () => {
  const services = [
    {
      id: 'solar',
      title: 'Solar Panels',
      category: 'Generation',
      description: 'Generate your own clean energy and significantly reduce electricity costs.',
      icon: Sun,
    },
    {
      id: 'battery',
      title: 'Battery Storage',
      category: 'Storage',
      description: 'Store excess solar energy or cheap off-peak grid electricity for when you need it.',
      icon: Battery,
    },
    {
      id: 'heat-pumps',
      title: 'Heat Pumps',
      category: 'Heating',
      description: 'Highly efficient, low-carbon heating systems for modern homes and businesses.',
      icon: Settings,
    },
    {
      id: 'insulation',
      title: 'Insulation',
      category: 'Efficiency',
      description: 'Stop heat escaping. Loft, cavity wall, and solid wall insulation solutions.',
      icon: Wind,
    },
    {
      id: 'boiler',
      title: 'Boiler Upgrades',
      category: 'Heating',
      description: 'High-efficiency boiler replacements to reduce gas consumption and heating bills.',
      icon: Flame,
    },
    {
      id: 'retrofit',
      title: 'Retrofit Assessments',
      category: 'Assessment',
      description: 'Comprehensive property evaluations to identify the best efficiency improvements.',
      icon: ClipboardList,
    }
  ];

  return (
    <section id="services" className="relative overflow-hidden bg-white py-14 md:py-16 lg:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-emerald/[0.06] blur-3xl" />

      <div className="container relative z-10">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald/20 bg-emerald-light/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald">
            Our Solutions
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-primary-navy md:text-4xl">
            Energy solutions for every property
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            We help you understand which energy solutions make sense for your property, and then connect you with the right accredited installation partners.
          </p>
        </div>

        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5 py-4 -my-4 md:py-0 md:my-0 -mx-4 px-4 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {services.map((service, index) => (
            <motion.a
              href={`/services/${service.id}`}
              key={service.id}
              id={service.id}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="block group w-[85vw] sm:w-[320px] md:w-auto shrink-0 md:shrink snap-center snap-always"
            >
              <SpotlightCard className="h-full rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_60px_-36px_rgba(14,35,65,0.22)] transition-all duration-300 group-hover:border-emerald/30 group-hover:shadow-[0_30px_70px_-38px_rgba(14,35,65,0.28)] md:p-7">
                <div className="flex h-full flex-col">
                  {/* Top accent that grows on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald to-emerald-600 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  {/* Faded step index */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-4 text-5xl font-bold leading-none tracking-tight text-primary-navy/[0.05] transition-colors duration-300 group-hover:text-emerald/10"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald to-emerald-600 text-white shadow-[0_10px_24px_-12px_rgba(26,174,99,0.7)] transition-transform duration-300 group-hover:scale-105">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mb-2 text-lg font-bold tracking-tight text-primary-navy transition-colors group-hover:text-emerald md:text-xl">
                    {service.title}
                  </h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-primary-navy transition-colors group-hover:text-emerald">
                    Learn more
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </SpotlightCard>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
