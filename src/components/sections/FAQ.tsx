import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const faqItems = [
  {
    question: "Do you carry out installations?",
    answer: "No, Open Energy Services is an independent energy consultancy. We do not carry out installations ourselves. Instead, we provide unbiased advice and connect you with our network of fully vetted, accredited installation partners who complete the work to the highest standards."
  },
  {
    question: "How does installer matching work?",
    answer: "Once we assess your property and determine the best energy efficiency upgrades, we reach out to our nationwide network of accredited partners. We source competitive quotes from installers who specialize in your required upgrades and cover your local area, presenting you with the best options to choose from."
  },
  {
    question: "Is your advice independent?",
    answer: "Absolutely. Because we are not tied to any single manufacturer or installer, our recommendations are 100% independent and tailored entirely to what is best for your property, your budget, and your energy goals."
  },
  {
    question: "Can I choose my own installer?",
    answer: "Yes, you have complete control over the final decision. We provide you with quotes and recommendations from our trusted network, but the choice of which installation partner to proceed with is entirely yours."
  },
  {
    question: "How do funding schemes work?",
    answer: "There are several government-backed schemes available, such as ECO4 and the Great British Insulation Scheme (GBIS). We check your eligibility based on factors like your property's EPC rating, your income, and qualifying benefits. If eligible, these grants can cover some or all of the costs of your energy upgrades."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = faqItems;

  return (
    <section id="faq" className="relative bg-white py-14 md:py-16 lg:py-20">
      <div className="container max-w-4xl">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center rounded-full border border-emerald/20 bg-emerald-light/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald">
            Support
          </span>
          <motion.h2 
            className="mt-5 mb-4 text-3xl font-bold tracking-tight text-primary-navy md:text-4xl lg:text-[3.05rem]"
          >
            Frequently asked questions
          </motion.h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Everything you need to know about independent advice, funding and installer matching.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              transition={{ delay: index * 0.1 }}
              className={`overflow-hidden rounded-[1.6rem] border transition-colors ${
                openIndex === index ? 'border-emerald/30 bg-white' : 'border-slate-200 bg-bg-grey'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left md:p-7"
              >
                <span className="pr-8 text-lg font-bold text-primary-navy">{faq.question}</span>
                <ChevronDown 
                  className={`text-emerald w-6 h-6 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mt-2 border-t border-slate-200 p-6 pt-0 leading-relaxed text-slate-600 md:p-7 md:pt-0">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
