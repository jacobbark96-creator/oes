import React from 'react';
import { Sun, Battery, Flame, Wind, Zap, Wrench, Home, PoundSterling } from 'lucide-react';

const items = [
  { icon: Sun, label: 'Solar Panels' },
  { icon: Battery, label: 'Battery Storage' },
  { icon: Flame, label: 'Heat Pumps' },
  { icon: Wind, label: 'Insulation' },
  { icon: Zap, label: 'EV Chargers' },
  { icon: Wrench, label: 'Boiler Upgrades' },
  { icon: Home, label: 'Retrofit Assessments' },
  { icon: PoundSterling, label: 'Funding & Grants' },
];

const Group: React.FC = () => (
  <div className="flex shrink-0 items-center">
    {items.map(({ icon: Icon, label }, i) => (
      <span
        key={i}
        className="flex items-center gap-3 whitespace-nowrap px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 sm:px-6 sm:text-sm"
      >
        <Icon size={18} className="text-emerald" />
        {label}
        <span aria-hidden="true" className="ml-3 h-1.5 w-1.5 rounded-full bg-emerald/50" />
      </span>
    ))}
  </div>
);

export const ServicesMarquee: React.FC = () => {
  return (
    <section
      aria-label="What we help with"
      className="relative overflow-hidden border-y border-white/10 bg-primary-navy py-4"
    >
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        <Group />
        <Group />
      </div>
    </section>
  );
};
