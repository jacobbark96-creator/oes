import React, { useState, useEffect } from 'react';
import { Menu, X, Upload, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadBillModal } from '../ui/UploadBillModal';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pathname, setPathname] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    setPathname(window.location.pathname);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Business', href: '/commercial-solar' },
    { name: 'Homeowners', href: '/#homeowners' },
    { name: 'Landlords', href: '/#landlords' },
    { name: 'About', href: '/about' },
  ];

  const isActive = (href: string) => {
    const path = href.split('#')[0];
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6 md:pt-5">
      <div className="container">
        <div
          className={`relative flex items-center justify-between rounded-[28px] border px-4 py-3 transition-all duration-500 md:px-6 ${
            scrolled
              ? 'border-slate-200/80 bg-white shadow-[0_20px_45px_-30px_rgba(14,35,65,0.4)]'
              : 'border-slate-200/60 bg-white shadow-soft'
          }`}
        >
          <motion.a 
            href="/"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group relative block h-14 w-[12rem] shrink-0 sm:w-[14rem] md:h-16 md:w-[16rem] lg:h-[4.5rem] lg:w-[18rem]"
          >
            <img 
              src="/OEMLogo.png" 
              alt="Open Energy Services Logo" 
              className="pointer-events-none absolute left-[-1.75rem] top-[-2.7rem] h-[8.75rem] max-w-none object-contain scale-[1.4] sm:scale-[1.5] origin-[25%_center] transition-transform duration-300 group-hover:scale-[1.45] sm:group-hover:scale-[1.55] md:left-[-2rem] md:top-[-3rem] md:h-[10rem] lg:left-[-2.35rem] lg:top-[-3.55rem] lg:h-[11.5rem]"
            />
          </motion.a>
          
          <div className="hidden flex-1 items-center justify-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`group relative whitespace-nowrap py-2 text-[15px] font-semibold tracking-tight transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-primary-navy'
                    : 'text-slate-500 hover:text-primary-navy'
                }`}
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-emerald transition-transform duration-200 ${
                    isActive(item.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            ))}
          </div>

          <div className="hidden shrink-0 items-center lg:flex">
            <motion.a 
              href="/eligibility"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald px-5 py-3 text-[15px] font-semibold text-white shadow-[0_12px_28px_-12px_rgba(26,174,99,0.7)] transition-all hover:bg-emerald/90 hover:shadow-[0_16px_34px_-12px_rgba(26,174,99,0.8)]"
            >
              Get started
              <ArrowRight size={18} />
            </motion.a>
          </div>

          <div className="lg:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              aria-label="Toggle menu"
              className="rounded-xl p-2 text-primary-navy transition-colors hover:bg-slate-100"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute left-0 top-full mt-3 w-full overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl lg:hidden"
          >
            <div className="space-y-2 px-6 pb-6 pt-4">
              {navLinks.map((item) => (
                <a 
                  key={item.name}
                  href={item.href} 
                  className={`block rounded-2xl px-3 py-3 text-base font-semibold tracking-tight transition-colors hover:bg-slate-50 ${
                    isActive(item.href) ? 'text-emerald' : 'text-text hover:text-primary-navy'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a 
                href="/eligibility"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald px-6 py-4 text-base font-semibold text-white shadow-lg shadow-emerald/20"
              >
                Get started
                <ArrowRight size={18} />
              </a>
              <button 
                onClick={() => { setIsOpen(false); setIsModalOpen(true); }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-4 text-base font-semibold text-white shadow-soft transition-colors hover:bg-orange-600"
              >
                <Upload size={20} />
                Upload Bill
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <UploadBillModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </nav>
  );
};
