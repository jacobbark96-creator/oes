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
      setScrolled(window.scrollY > 8);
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
    // In-page anchors (e.g. /#homeowners) are not top-level pages, so they
    // should never be highlighted as the current section.
    if (href.includes('#')) return false;
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-300 ${
        scrolled
          ? 'border-slate-200 shadow-[0_14px_38px_-30px_rgba(14,35,65,0.55)]'
          : 'border-slate-200/70'
      }`}
    >
      <div className="container">
        <div className="relative flex h-16 items-center justify-between gap-4 md:h-[4.75rem]">
          {/* Logo — the source asset carries a lot of transparent padding, so it is
              scaled and offset to crop back to the visible wordmark. */}
          <a
            href="/"
            aria-label="Open Energy Services — home"
            className="group relative block h-[2.2rem] w-[10.2rem] shrink-0 md:h-[2.72rem] md:w-[12.6rem]"
          >
            <img
              src="/OEMLogo.png"
              alt="Open Energy Services"
              className="pointer-events-none absolute left-[-3.83rem] top-[-4.48rem] h-[11.68rem] max-w-none object-contain transition-transform duration-300 md:left-[-4.74rem] md:top-[-5.54rem] md:h-[14.43rem]"
            />
          </a>

          <div className="hidden flex-1 items-center justify-center gap-8 lg:flex xl:gap-10">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`group relative whitespace-nowrap py-2 text-[15px] font-medium tracking-tight transition-colors duration-200 ${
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
            <a
              href="/eligibility"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald px-5 py-3 text-[15px] font-semibold text-white shadow-[0_12px_26px_-14px_rgba(26,174,99,0.75)] transition-colors duration-200 hover:bg-emerald-600"
            >
              Get started
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="rounded-lg p-2 text-primary-navy transition-colors hover:bg-slate-100"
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
            className="absolute inset-x-0 top-full overflow-hidden border-b border-slate-200 bg-white shadow-xl lg:hidden"
          >
            <div className="container space-y-1 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold tracking-tight transition-colors hover:bg-slate-50 ${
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
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald px-6 py-4 text-base font-semibold text-white"
              >
                Get started
                <ArrowRight size={18} />
              </a>
              <button
                onClick={() => { setIsOpen(false); setIsModalOpen(true); }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-4 text-base font-semibold text-primary-navy"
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
