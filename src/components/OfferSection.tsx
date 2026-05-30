import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';

interface OfferSectionProps {
  onOpenCheckout: () => void;
}

export default function OfferSection({ onOpenCheckout }: OfferSectionProps) {
  return (
    <section id="offer_section" className="bg-[#010f25] py-20 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-14">
          <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold flex items-center justify-center gap-1.5">
            <Sparkles className="h-4 w-4 animate-spin-slow" />
            OFERTA ÚNICA E LIMITADA
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-tight font-serif">
            Tudo isso por menos <br className="sm:hidden" />
            <span className="gold-text italic">
              que um único lanche.
            </span>
          </h2>
          <p className="text-slate-400 font-light text-sm max-w-md mx-auto leading-relaxed font-sans">
            Compare o preço desta inteligência duradoura com pequenos gastos que desaparecem em minutos.
          </p>
        </div>

        {/* Pricing Box Wrapper */}
        <div className="glass border-[#d4af37]/35 rounded-2xl overflow-hidden shadow-2xl max-w-2xl mx-auto font-sans">
          
          {/* Discount Banner head */}
          <div className="gold-gradient px-6 py-3 text-center">
            <span className="text-slate-950 font-black text-[11px] tracking-widest uppercase block font-sans">
              ★ VOCÊ ESTÁ ECONOMIZANDO R$ 83,00 HOJE DE IMEDIATO ★
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            
            {/* Table Checklist */}
            <div className="space-y-4 border-b border-white/10 pb-6">
              
              <div className="flex justify-between items-center text-sm md:text-base">
                <div className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 gold-text shrink-0" />
                  <span className="text-slate-200 font-medium font-serif">E-book Mentalidade de Sucesso (Principal)</span>
                </div>
                <span className="text-[#d4af37] font-semibold font-mono">R$ 14,97</span>
              </div>

              <div className="flex justify-between items-center text-sm md:text-base">
                <div className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 gold-text shrink-0" />
                  <span className="text-slate-350 font-light">Bônus 1: Plano de Ação 30 Dias</span>
                </div>
                <span className="text-slate-400 line-through font-mono text-xs font-light">R$ 27,00</span>
              </div>

              <div className="flex justify-between items-center text-sm md:text-base">
                <div className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 gold-text shrink-0" />
                  <span className="text-slate-350 font-light">Bônus 2: 50 Frases Que Mudam a Mente</span>
                </div>
                <span className="text-slate-400 line-through font-mono text-xs font-light">R$ 19,00</span>
              </div>

              <div className="flex justify-between items-center text-sm md:text-base mb-2">
                <div className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 gold-text shrink-0" />
                  <span className="text-slate-350 font-light">Bônus 3: Hábitos de Pessoas Realizadoras</span>
                </div>
                <span className="text-slate-400 line-through font-mono text-xs font-light">R$ 37,00</span>
              </div>

            </div>

            {/* Price Calculations */}
            <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-center sm:text-left">
              
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold block mb-1">
                  VALOR DE MERCADO RECOMENDADO:
                </span>
                <span className="text-sm text-slate-400 line-through font-mono font-light">
                  R$ 97,97
                </span>
              </div>

              <div className="text-center sm:text-right">
                <span className="text-[9px] text-emerald-400 uppercase tracking-widest font-mono font-extrabold bg-emerald-500/10 px-2 py-1 rounded block mb-1.5 max-w-max mx-auto sm:mr-0">
                  OFERTA ATUAL COM 85% DE DESCONTO:
                </span>
                <div className="flex items-baseline justify-center sm:justify-end gap-1.5">
                  <span className="text-xs text-slate-300 font-light">Apenas</span>
                  <span className="text-4xl font-extrabold gold-text font-serif">R$ 14,97</span>
                </div>
              </div>

            </div>

            {/* Dynamic Checkout Trigger */}
            <div className="pt-2">
              <button
                onClick={onOpenCheckout}
                className="w-full gold-gradient text-black font-black py-4.5 rounded-lg text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.98] shadow-lg shadow-yellow-950/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                QUERO ACESSAR AGORA
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* trust seals */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 border-t border-white/5 text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Compra segura garantida
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CreditCard className="h-3.5 w-3.5 text-emerald-500" /> Liberação via Pix e Cartão
              </span>
              <span>•</span>
              <span>Acesso imediato para download</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
