import React from 'react';
import { motion } from 'motion/react';
import { Plus, X, Check, ArrowRightLeft, Sparkles } from 'lucide-react';
import { TRANSITION_BEFORE, TRANSITION_AFTER } from '../data.ts';

export default function TransitionSection() {
  return (
    <section id="transition_section" className="bg-[#020b1b] py-20 relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Title block */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold flex items-center justify-center gap-1.5">
            <ArrowRightLeft className="h-4 w-4" />
            A Grande Bifurcação
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-[1.1] font-serif">
            Tudo muda quando <br className="xs:block md:hidden" />
            <span className="gold-text italic">
              sua mentalidade muda.
            </span>
          </h2>
          <p className="text-slate-400 font-light text-sm max-w-lg mx-auto leading-relaxed">
            Veja a comparação objetiva entre continuar repetindo os mesmos velhos hábitos ou adotar os algoritmos de sucesso do nosso treinamento.
          </p>
        </div>

        {/* Side-by-Side Comparison Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch font-sans">
          
          {/* Column ANTES */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-rose-950/10 border border-rose-900/20 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between hover:border-red-500/25 transition-all duration-300"
          >
            {/* Dark background overlay */}
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <X className="h-40 w-40 text-red-500" />
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 font-bold border border-red-500/20">
                  <X className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-red-400 font-bold tracking-widest font-mono block">SUA SITUAÇÃO ATUAL</span>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-serif">ANTES</h3>
                </div>
              </div>

              <ul className="space-y-4">
                {TRANSITION_BEFORE.map((item, id) => (
                  <li key={id} className="flex items-start gap-3">
                    <span className="min-w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-xs mt-0.5">
                      ✕
                    </span>
                    <span className="text-slate-300 text-sm leading-relaxed font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-red-500/10 text-xs text-slate-400 italic font-light">
              Resultados: Frustração contínua e sensação de estagnação prolongada.
            </div>
          </motion.div>

          {/* Column DEPOIS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass border-l-2 gold-border rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between shadow-[0_0_40px_rgba(212,175,55,0.02)] hover:border-[#d4af37]/35 transition-all duration-300"
          >
            {/* Glowing gold dot background */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold border border-emerald-500/20">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-emerald-400 font-bold tracking-widest font-mono block">DEPOIS DO MÉTODO</span>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-1.5 font-serif">
                    DEPOIS
                    <Sparkles className="h-4 w-4 gold-text animate-pulse" />
                  </h3>
                </div>
              </div>

              <ul className="space-y-4">
                {TRANSITION_AFTER.map((item, id) => (
                  <li key={id} className="flex items-start gap-3">
                    <span className="min-w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-[10px] mt-0.5">
                      ✓
                    </span>
                    <span className="text-white text-sm font-semibold leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-emerald-500/10 text-xs gold-text font-medium font-mono tracking-wider">
              ✓ Resultados: Crescimento profissional, rotina resoluta e inteligência material ativa.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
