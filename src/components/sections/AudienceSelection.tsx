import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Key, ArrowRight, PiggyBank } from 'lucide-react';

type Audience = {
  id: string;
  label: string;
  title: string;
  icon: React.ComponentType<{ size?: number | string; className?: string; strokeWidth?: number }>;
  description: string;
  cta: string;
  link: string;
  image: string;
  accentText: string;
  accentBar: string;
  callout?: { title: string; subtitle: string; href: string };
};

const cardImage = (prompt: string) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=landscape_16_9`;

const audiences: Audience[] = [
  {
    id: 'business',
    label: 'Business',
    title: 'Commercial Energy & Sustainability',
    icon: Building2,
    description:
      'Energy procurement, solar installations, battery storage, energy efficiency and commercial funding.',
    cta: 'Explore Business Solutions',
    link: '/commercial-solar',
    image: cardImage(
      'modern commercial glass office building exterior, corporate architecture, golden hour, professional photograph'
    ),
    accentText: 'text-blue-600',
    accentBar: 'bg-blue-600'
  },
  {
    id: 'homeowner',
    label: 'Homeowners',
    title: 'Home Energy Improvements',
    icon: Home,
    description:
      'Solar, battery storage, heating, insulation and access to available grants and funding.',
    cta: 'Explore Home Solutions',
    link: '/#homeowners',
    image: cardImage(
      'UK suburban house with solar panels on the roof, bright daylight, greenery, photorealistic'
    ),
    accentText: 'text-emerald',
    accentBar: 'bg-emerald',
    callout: {
      title: 'Claim up to £2,000 cashback',
      subtitle: 'with select energy improvements',
      href: '/eligibility?utm_source=internal&utm_medium=website&utm_campaign=mortgage_cashback'
    }
  },
  {
    id: 'landlord',
    label: 'Landlords',
    title: 'Property & Portfolio Solutions',
    icon: Key,
    description:
      'Energy efficiency improvements, retrofit programmes, compliance, funding and installer support.',
    cta: 'Explore Landlord Solutions',
    link: '/#landlords',
    image: cardImage(
      'row of traditional British red brick terraced houses, residential street, UK, photorealistic'
    ),
    accentText: 'text-orange-500',
    accentBar: 'bg-orange-500'
  }
];

export const AudienceSelection: React.FC = () => {
  return (
    <section id="who-we-help" className="relative bg-bg-grey py-14 md:py-16 lg:py-20">
      <div className="container">
        <div className="mb-10 max-w-3xl md:mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-emerald" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Who we help</span>
          </div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-primary-navy md:text-4xl lg:text-[3rem]">
            Energy solutions for every situation.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Whether you're managing a business, improving your home or overseeing a property portfolio, we make energy improvements simpler.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {audiences.map((audience, index) => (
            <motion.article
              key={audience.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_20px_45px_-25px_rgba(15,23,42,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(15,23,42,0.05),0_30px_60px_-28px_rgba(15,23,42,0.42)]"
            >
              {/* Photo */}
              <div className="relative h-40 overflow-hidden md:h-44">
                <img
                  src={audience.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Body */}
              <div className="relative flex flex-1 flex-col p-6 pl-7">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 h-12 w-1 rounded-r-full ${audience.accentBar}`}
                />

                <div className="mb-3.5 flex items-center gap-2.5">
                  <audience.icon size={22} strokeWidth={2} className={audience.accentText} />
                  <span className={`text-xs font-bold uppercase tracking-[0.18em] ${audience.accentText}`}>
                    {audience.label}
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-snug tracking-tight text-primary-navy md:text-[1.35rem]">
                  {audience.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{audience.description}</p>

                {audience.callout && (
                  <a
                    href={audience.callout.href}
                    className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-light/70 p-3.5 transition-colors hover:bg-emerald-light"
                  >
                    <PiggyBank size={22} className="shrink-0 text-emerald" />
                    <span className="text-[13px] leading-snug">
                      <span className="block font-bold text-primary-navy">{audience.callout.title}</span>
                      <span className="block text-slate-600">{audience.callout.subtitle}</span>
                    </span>
                  </a>
                )}

                <a
                  href={audience.link}
                  className={`mt-auto flex items-center gap-2 pt-6 text-sm font-bold ${audience.accentText} transition-opacity hover:opacity-80`}
                >
                  {audience.cta}
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
