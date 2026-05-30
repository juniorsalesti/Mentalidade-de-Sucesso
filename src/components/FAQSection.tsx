import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS_DATA } from '../data.ts';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq_section" className="bg-[#010f25] py-20 relative">
      {/* Top divide line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent" />

      <div className="max-w-3xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold flex items-center justify-center gap-1.5">
            <HelpCircle className="h-4 w-4" />
            DÚVIDAS FREQUENTES
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-tight font-serif">
            Perguntas <span className="gold-text italic">frequentes</span>
          </h2>
          <p className="text-slate-400 font-light text-sm max-w-sm mx-auto leading-relaxed font-sans">
            Ainda com dúvidas sobre a entrega ou conteúdo? Confira as respostas rápidas elaboradas para te guiar.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4 font-sans">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass hover:border-[#d4af37]/35 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 text-white hover:text-amber-300 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="font-bold text-sm md:text-base tracking-wide leading-snug font-serif">
                    {faq.question}
                  </span>
                  <span className="p-1 rounded-full bg-white/5 text-slate-400">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-amber-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-xs md:text-sm text-slate-305 leading-relaxed border-t border-white/5 pt-3 font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
