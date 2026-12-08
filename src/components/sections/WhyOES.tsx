import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export const WhyOES: React.FC = () => {
  const benefits = [
    {
      title: "Independent Advice",
      desc: "We aren't tied to a single installation solution. We assess what makes sense for your property or business."
    },
    {
      title: "Trusted Installer Network",
      desc: "We connect customers with trusted, appropriately accredited installation partners."
    },
    {
      title: "Funding Expertise",
      desc: "We help identify funding and finance opportunities that may be available."
    },
    {
      title: "One Point of Contact",
      desc: "We help simplify the process from initial assessment through to finding the right installation partner."
    },
    {
      title: "No Pressure",
      desc: "Customers receive straightforward information and can make their own decision."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-bg-grey py-14 md:py-16 lg:py-20">
      <div className="container relative z-10">
        <div className="flex flex-row items-stretch gap-6 md:gap-10 lg:gap-16">
          <motion.div
            transition={{ duration: 0.8 }}
            className="relative w-[30%] sm:w-[35%] lg:w-[30%] shrink-0"
          >
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/70 shadow-[0_30px_90px_-38px_rgba(14,35,65,0.3)]">
              <img 
                src="/homeimage.png" 
                alt="Professional Energy Consultant" 
                width={600}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-navy/40 to-transparent" />
            </div>
            
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <span className="mb-4 inline-flex items-center rounded-full border border-emerald/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald">
              Why Open Energy Services
            </span>
            <h2 className="mb-6 md:mb-8 text-2xl md:text-3xl font-bold leading-tight tracking-tight text-primary-navy lg:text-[3.1rem]">
              Why use OES?
            </h2>

            <div className="flex flex-col gap-4 md:gap-5">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 md:gap-4 rounded-[1.5rem] border border-white/80 bg-white/70 p-4 md:p-5 shadow-sm backdrop-blur-sm transition-all hover:bg-white">
                  <div className="mt-1 flex h-6 w-6 md:h-8 md:w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-light">
                    <CheckCircle2 className="h-3 w-3 md:h-4 md:w-4 text-emerald" />
                  </div>
                  <div>
                    <h3 className="text-[15px] md:text-[17px] font-bold text-primary-navy mb-0.5 md:mb-1">{benefit.title}</h3>
                    <p className="text-slate-600 text-[13px] md:text-[15px] leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
