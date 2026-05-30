import React from 'react';
import { motion } from 'motion/react';
import { Gift, Plus, ShieldAlert, Sparkles, CheckSquare } from 'lucide-react';
import bonusMockup from '../assets/images/bonus_mockup_1780113011057.png';
import { BONUSES_DATA } from '../data.ts';

interface BonusSectionProps {
  onOpenCheckout: () => void;
}

export default function BonusSection({ onOpenCheckout }: BonusSectionProps) {
  return (
    <section id="bonus_section" className="bg-[#010f25] py-20 relative overflow-hidden">
      {/* Absolute glow design */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold px-3 py-1 bg-amber-400/10 border border-amber-400/20 rounded-md inline-block">
            PRESENTE ESPECIAL HOJE
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-tight font-serif">
            Você recebe <span className="gold-text italic">3 bônus exclusivos</span>
          </h2>
          <p className="text-slate-400 font-light text-sm max-w-lg mx-auto leading-relaxed font-sans">
            Se inscrevendo hoje, você adquire as 3 ferramentas de aceleração mais solicitadas de nossa comunidade sem pagar nenhum centavo a mais por elas.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center font-sans">
          
          {/* Column Left: Grouped Bundle Mockup (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-[#d4af37]/15 rounded-3xl blur-2xl pointer-events-none" />
              <img
                src={bonusMockup}
                alt="4 Livros do Combo Mentalidade de Sucesso"
                className="w-full max-w-[280px] sm:max-w-xs md:max-w-sm h-auto rounded-2xl shadow-2xl border border-[#d4af37]/20 relative z-10 hover:scale-[1.02] transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <p className="text-[10px] text-[#d4af37] font-mono uppercase tracking-widest font-bold text-center mt-6">
              ✓ Combo Completo de Transformação Digital
            </p>
          </div>

          {/* Column Right: Bonus Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4">
              {BONUSES_DATA.map((bonus, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass hover:bg-white/[0.05] hover:border-[#d4af37]/35 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start transition-all"
                >
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-amber-400 font-black border border-[#d4af37]/20">
                    <Gift className="h-5 w-5 gold-text" />
                  </div>
                  
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                       <div className="flex items-center gap-2">
                        <span className="text-[8px] font-bold text-black gold-gradient px-1.5 py-0.5 rounded font-mono uppercase tracking-widest">
                          {bonus.tag}
                        </span>
                        <h4 className="text-sm font-bold text-white uppercase tracking-tight font-serif">
                          {bonus.title}
                        </h4>
                      </div>
                      <span className="text-[10px] font-medium text-slate-450 line-through">
                        Separado: R$ {bonus.value.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-305 leading-relaxed font-light">
                      {bonus.desc}
                    </p>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono block">
                      ✓ Grátis se comprar hoje
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Value Stacking Graphic Effect */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass border-t-2 gold-border rounded-xl p-5 space-y-3"
            >
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
                <div className="text-center sm:text-left">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                    Empilhamento de Valor Real:
                  </h4>
                  <p className="text-xs text-slate-400 pt-0.5 font-light">
                    Mentalidade (14,97) + Plano 30 dias (27) + 50 Frases (19) + Hábitos (37)
                  </p>
                </div>
                <div className="text-center sm:text-right">
                  <div className="text-xs text-slate-400 line-through font-light">Valor Total: R$ 97,97</div>
                  <div className="text-lg font-bold gold-text font-serif">HOJE: APENAS R$ 14,97</div>
                </div>
              </div>

              {/* Interactive CTA to active the pricing modal */}
              <button
                onClick={onOpenCheckout}
                className="w-full gold-gradient text-black font-black text-xs py-4 rounded-lg tracking-widest uppercase transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.98] cursor-pointer shadow-lg shadow-yellow-950/20"
              >
                QUERO RESGATAR MEUS PRESENTES
              </button>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
