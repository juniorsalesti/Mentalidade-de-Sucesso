import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, HelpCircle } from 'lucide-react';
import { MODULES_DATA } from '../data.ts';

export default function ContentModules() {
  return (
    <section id="modules_section" className="bg-[#020b1b] py-20 relative">
      {/* Top divide line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent" />

      <div className="max-w-5xl mx-auto px-4">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold flex items-center justify-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            Conteúdo Detalhado
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-[1.1] font-serif">
            O que você vai <span className="gold-text italic">aprender</span>
          </h2>
          <p className="text-slate-400 font-light text-sm max-w-lg mx-auto leading-relaxed font-sans">
            Abra a caixa-preta das mentes de altíssima performance. Veja o índice completo de tópicos que reprogramará sua trajetória em 6 passos estratégicos.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
          {MODULES_DATA.map((mod, index) => {
            const numStr = (index + 1).toString().padStart(2, '0');
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass hover:bg-[#031a40]/30 border border-white/5 hover:border-[#d4af37]/35 rounded-xl p-6 transition-all duration-300 relative overflow-hidden group hover:scale-[1.01]"
              >
                {/* Massive Watermark Icon Numbering */}
                <div className="absolute top-2 right-4 text-[52px] font-bold text-[#d4af37]/5 select-none font-serif group-hover:text-[#d4af37]/10 transition-colors">
                  {numStr}
                </div>

                <div className="space-y-3 relative z-10">
                  <div className="inline-flex text-[9px] font-mono gold-text font-bold tracking-widest uppercase bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded">
                    Módulo {numStr}
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug font-serif group-hover:text-[#d4af37] transition-colors">
                    {mod.title.replace(`Módulo ${mod.id}: `, '')}
                  </h3>
                  <p className="text-xs text-slate-305 leading-relaxed font-light">
                    {mod.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
