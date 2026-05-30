import React from 'react';
import { motion } from 'motion/react';
import { Timer, ZapOff, EyeOff, Compass, Lock, TrendingDown, AlertCircle } from 'lucide-react';
import { PAIN_ITEMS } from '../data.ts';

const iconsMap = [
  <Timer className="h-6 w-6 text-amber-400" />,
  <ZapOff className="h-6 w-6 text-amber-400" />,
  <EyeOff className="h-6 w-6 text-amber-400" />,
  <Compass className="h-6 w-6 text-amber-400" />,
  <Lock className="h-6 w-6 text-amber-400" />,
  <TrendingDown className="h-6 w-6 text-amber-400" />,
];

export default function PainSection() {
  return (
    <section id="pain_section" className="bg-[#010f25] py-24 border-t border-white/5 relative">
      {/* Visual Ambient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />

      <div className="max-w-5xl mx-auto px-4">
        
        {/* Header content explanation */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold flex items-center justify-center gap-2">
            <AlertCircle className="h-4 w-4" />
            DIAGNÓSTICO CRÍTICO
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white uppercase leading-[1.1] font-serif">
            Por que sua vida <span className="gold-text italic">ainda não mudou?</span>
          </h2>
          <p className="text-slate-350 text-sm md:text-base font-light max-w-xl mx-auto leading-relaxed">
            Seja sincero consigo mesmo: você sente que se esforça, trabalha duro, mas ano após ano, parece estar correndo em círculos. Os sintomas são familiares?
          </p>
        </div>

        {/* Bento Grid layout of Pain Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PAIN_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass hover:bg-white/[0.06] hover:border-[#d4af37]/30 rounded-xl p-6 transition-all duration-300 shadow-md group"
            >
              <div className="h-12 w-12 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                {iconsMap[index] || <AlertCircle className="h-6 w-6 gold-text" />}
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight uppercase mb-2 font-serif">
                {item.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Final emotional punchline card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 glass border-l-2 gold-border rounded-xl p-8 max-w-3xl mx-auto text-left relative overflow-hidden shadow-xl"
        >
          {/* Subtle decoration */}
          <div className="absolute right-4 bottom-4 text-white/5 font-black text-8xl font-mono select-none">
            !
          </div>

          <div className="relative z-10 space-y-3">
            <h4 className="text-xs font-bold gold-text uppercase tracking-widest font-mono">
              A Verdadeira Causa da Inércia
            </h4>
            <div className="space-y-4">
              <p className="text-lg md:text-xl font-bold text-white leading-snug font-serif">
                O problema não é falta de capacidade ou falta de força de vontade.
              </p>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light font-sans">
                O problema é a forma como você foi condicionado a pensar, treinado para procrastinar 
                e adestrado para preferir as falsas recompensas imediatas em vez do crescimento real.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
