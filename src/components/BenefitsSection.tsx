import React from 'react';
import { motion } from 'motion/react';
import { Check, Star, Award } from 'lucide-react';
import { BENEFITS_DATA } from '../data.ts';

export default function BenefitsSection() {
  return (
    <section id="benefits_section" className="bg-[#020b1b] py-20 relative">
      {/* Top divide line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent" />

      <div className="max-w-4xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-14">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold flex items-center justify-center gap-1.5">
            <Award className="h-4 w-4" />
            PROMESSA DE RETORNO
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-tight font-serif">
            O que pode mudar <span className="gold-text italic">na sua vida</span>
          </h2>
          <p className="text-slate-400 font-light text-sm max-w-md mx-auto leading-relaxed font-sans">
            Ao se comprometer com as diretrizes de nosso e-book, você desbloqueará uma remodelagem completa de produtividade material.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
          {BENEFITS_DATA.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass hover:bg-white/[0.05] border border-white/5 rounded-xl p-4 flex items-center gap-3 hover:border-emerald-500/35 transition-all group"
            >
              <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                {benefit}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
