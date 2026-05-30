import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, RefreshCw, Milestone } from 'lucide-react';

export default function GarantiaSection() {
  return (
    <section id="garantia_section" className="bg-[#020b1b] py-20 relative">
      {/* Top divide line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent" />

      <div className="max-w-4xl mx-auto px-4">
        
        <div className="glass border-[#d4af37]/30 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left relative overflow-hidden font-sans">
          
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-xl pointer-events-none" />

          {/* Guarantee Badge Icon (with metallic gold look styles) */}
          <div className="shrink-0 relative">
            {/* Outer golden circle frame */}
            <div className="h-28 w-28 rounded-full gold-gradient p-1 shadow-xl flex items-center justify-center animate-spin-slow">
              <div className="h-full w-full rounded-full bg-[#010f25] border border-amber-500/20 flex flex-col items-center justify-center text-center">
                <span className="text-[9px] font-bold tracking-widest gold-text font-mono">GARANTIA</span>
                <span className="text-3xl font-extrabold text-white font-serif leading-none">7</span>
                <span className="text-[9px] font-bold tracking-widest gold-text font-mono leading-none">DIAS</span>
              </div>
            </div>
            
            {/* Shield Check overlay icon */}
            <div className="absolute -bottom-1 -right-1 h-9 w-9 bg-emerald-500 rounded-full border-2 border-[#010f25] flex items-center justify-center text-white shadow-md">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-4 flex-1">
            <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold block">
              COMPROMISSO BLINDADO
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tight font-serif">
              Você não corre nenhum risco.
            </h2>
            <div className="space-y-3 text-slate-300 text-sm md:text-base leading-relaxed font-light">
              <p>
                Adquirindo o e-book hoje, você está totalmente protegido pela nossa <strong>Garantia Incondicional de 7 Dias.</strong>
              </p>
              <p className="text-slate-400 text-xs md:text-sm font-light">
                Isso significa que você tem 168 horas completas para ler e aplicar o método. Se por qualquer motivo achar que os conhecimentos partilhados não gerarem um choque tático positivo na sua disciplina ou mentalidade, basta solicitar o reembolso. Devolveremos 100% do seu valor imediatamente, sem discussões, sem burocracia, e continuamos amigos. Risco zero absoluto.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
