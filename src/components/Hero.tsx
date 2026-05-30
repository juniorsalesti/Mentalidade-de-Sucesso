import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, BookOpen, ChevronRight, ShieldCheck, Zap } from 'lucide-react';
const mainMockup = 'https://i.ibb.co/PzWnM4d5/Chat-GPT-Image-30-de-mai-de-2026-01-06-27.png';

interface HeroProps {
  onOpenCheckout: () => void;
}

export default function Hero({ onOpenCheckout }: HeroProps) {
  return (
    <section id="hero_section" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-[#010711] via-[#010f25] to-[#010a18]">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text content card (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Tagline / Micro-badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-wider font-semibold uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Método Científico e Comportamental</span>
            </motion.div>

            {/* Primary Catchy Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase font-serif"
            >
              Você não está sem<br className="hidden sm:inline" />
              <span className="gold-text italic block mt-1">
                potencial.
              </span>
              <span className="text-xl sm:text-2xl lg:text-3xl block text-slate-300 font-light mt-4 normal-case font-sans tracking-wide">
                Está preso a uma mentalidade que te impede de crescer. Desenvolva foco e disciplina inabalável.
              </span>
            </motion.h1>

            {/* Deep persuasive subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 font-light text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              Descubra os princípios ancestrais e modernos que ajudam pessoas comuns a desenvolver 
              <strong> foco inabalável, disciplina severa, visão de oportunidades invisíveis</strong> e a atitude cirúrgica para quebrar a estagnação de uma vez por todas.
            </motion.p>

            {/* Price block & CTA Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl p-6 shadow-2xl relative overflow-hidden max-w-lg mx-auto lg:mx-0"
            >
              {/* Gold light reflections */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#d4af37]/10 to-transparent rounded-full pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold font-mono">
                    Acesso Imediato Vitalício
                  </span>
                  <div className="flex items-baseline justify-center sm:justify-start gap-1.5 pt-0.5">
                    <span className="text-xs text-slate-400 line-through">De R$ 98</span>
                    <span className="text-3xl sm:text-4xl font-extrabold gold-text font-serif">
                      R$ 14,97
                    </span>
                  </div>
                  <span className="text-[9px] gold-text uppercase tracking-wider block font-semibold font-mono">
                    Preço Promocional Hoje
                  </span>
                </div>

                <button
                  id="hero_cta_btn"
                  onClick={onOpenCheckout}
                  className="w-full sm:w-auto gold-gradient text-black font-black px-6 py-4.5 rounded-lg text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-yellow-900/20 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Quero Mudar de Mentalidade
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Mini Badges inside card */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 mt-5 pt-4 text-center">
                <div className="text-center space-y-0.5">
                  <span className="text-[9px] text-slate-400 block font-bold tracking-wider font-sans">MÉTODO</span>
                  <p className="text-[10px] text-white font-bold uppercase tracking-widest font-sans">100% Digital</p>
                </div>
                <div className="border-x border-white/10 text-center space-y-0.5 text-xs">
                  <span className="text-[9px] text-slate-400 block font-bold tracking-wider font-sans">RECOMPENSA</span>
                  <p className="text-[10px] text-white font-bold uppercase tracking-widest font-sans">Acesso Imediato</p>
                </div>
                <div className="text-center space-y-0.5">
                  <span className="text-[9px] text-slate-400 block font-bold tracking-wider font-sans">GARANTIA</span>
                  <p className="text-[10px] text-white font-bold uppercase tracking-widest font-sans">7 Dias</p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Product cover columns mockup (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* Visual halo reflection behind mockup */}
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-amber-500/20 to-blue-500/10 blur-[60px] pointer-events-none -z-10" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 5 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative group cursor-pointer perspective-1000"
              onClick={onOpenCheckout}
            >
              {/* Product Mockup Container */}
              <div className="relative z-10 transition-transform duration-500 group-hover:rotate-1 group-hover:scale-[1.02]">
                <img
                  src={mainMockup}
                  alt="Livro Mentalidade de Sucesso Mockup"
                  className="w-full max-w-[280px] sm:max-w-xs h-auto rounded-xl shadow-[0_25px_50px_-12px_rgba(1,15,37,0.8),0_0_40px_rgba(245,158,11,0.15)] border border-white/10"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glossy overlay effect for premium look */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-xl" />
              </div>

              {/* Bottom reflection under Mockup */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-64 h-5 bg-gradient-to-b from-amber-500/20 to-transparent blur-md rounded-full pointer-events-none opacity-50" />
            </motion.div>

            {/* Sub-hero badge detail stating the name and purpose */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 text-center space-y-1.5 px-4"
            >
              <h2 className="text-xl font-black text-amber-400 tracking-wider font-mono">
                MENTALIDADE DE SUCESSO
              </h2>
              <p className="text-xs text-slate-400 max-w-xs uppercase leading-relaxed font-semibold tracking-wide">
                Os princípios que transformam pessoas comuns em realizadores extraordinários.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
