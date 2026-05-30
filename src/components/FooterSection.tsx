import React from 'react';
import { ShieldCheck, Zap, Lock, BookOpen } from 'lucide-react';

interface FooterSectionProps {
  onOpenCheckout: () => void;
}

export default function FooterSection({ onOpenCheckout }: FooterSectionProps) {
  return (
    <footer id="footer_section" className="bg-[#010711] pt-20 pb-12 relative overflow-hidden">
      {/* Glow decorative pattern */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center space-y-12">
        
        {/* Giant emotional call-to-action title */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight uppercase tracking-tight max-w-3xl mx-auto font-serif">
            Sua vida não muda <br />
            quando você deseja. <br className="sm:hidden" />
            <span className="gold-text italic">
              Sua vida muda quando você decide.
            </span>
          </h2>
          
          <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto leading-relaxed font-sans font-light">
            Continuar procrastinando e adiando seus planos te custará muito mais caro do que R$ 14,97. Faça a única escolha sensata que aproximará você de seus maiores sonhos profissionais e financeiros.
          </p>
        </div>

        {/* Large action CTA button */}
        <div className="space-y-4 max-w-md mx-auto font-sans">
          <button
            onClick={onOpenCheckout}
            className="w-full gold-gradient text-slate-950 font-black py-4.5 px-8 rounded-lg text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-yellow-950/20 cursor-pointer"
          >
            QUERO MUDAR MINHA MENTALIDADE AGORA
          </button>

          {/* Core Trust Seals */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-slate-400 text-[10px] uppercase font-mono tracking-wider pt-2">
            <div className="flex items-center justify-center gap-1.5 p-2 rounded bg-white/5 border border-white/5">
              <Lock className="h-3.5 w-3.5 text-emerald-500" />
              <span>Compra 100% Segura</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 p-2 rounded bg-white/5 border border-white/5">
              <Zap className="h-3.5 w-3.5 text-emerald-500" />
              <span>Acesso Imediato</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 p-2 rounded bg-white/5 border border-white/5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Garantia de 7 Dias</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 p-2 rounded bg-white/5 border border-white/5">
              <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
              <span>Conteúdo Digital</span>
            </div>
          </div>
        </div>

        {/* Legal and copy disclosures */}
        <div className="pt-12 border-t border-white/5 text-slate-500 text-[11px] leading-relaxed space-y-2">
          <p>
            © {new Date().getFullYear()} Mentalidade de Sucesso • Todos os direitos reservados.
          </p>
          <p className="max-w-2xl mx-auto">
            Este site não é afiliado ao Google, Facebook ou qualquer rede de mídia social. Toda e qualquer informação disposta neste material são frutos de experiências corporativas e de desenvolvimento de mentalidade. Os resultados dependem da dedicação de cada indivíduo.
          </p>
        </div>

      </div>
    </footer>
  );
}
