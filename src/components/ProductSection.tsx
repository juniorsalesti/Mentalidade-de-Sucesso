import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Compass, Star, TrendingUp, Lightbulb, PlaySquare, CalendarDays, CheckCircle } from 'lucide-react';
const mainMockup = 'https://i.ibb.co/PzWnM4d5/Chat-GPT-Image-30-de-mai-de-2026-01-06-27.png';

interface ProductSectionProps {
  onOpenCheckout: () => void;
}

const pillars = [
  {
    title: 'Disciplina Inabalável',
    desc: 'Como programar sua mente de forma que as ações fundamentais ocorram de maneira reflexiva, eliminando a dependência do humor passageiro.',
    icon: <Trophy className="h-6 w-6 text-amber-400" />,
  },
  {
    title: 'Mentalidade de Crescimento',
    desc: 'Substitua de uma vez por todas o teto invisível de escassez por uma mentalidade calibrada no mérito, abundância e otimização.',
    icon: <TrendingUp className="h-6 w-6 text-amber-400" />,
  },
  {
    title: 'Visão de Oportunidades',
    desc: 'O método científico para ler lacunas de mercado e monetizar habilidades antes ignoradas, encontrando valor onde outros enxergam barulho.',
    icon: <Lightbulb className="h-6 w-6 text-amber-400" />,
  },
  {
    title: 'Padrão de Ação Imediata',
    desc: 'Sistemas táticos para esmagar a paralisia por análise e impulsionar execuções rápidas e inteligentes, utilizando exatamente o que você tem hoje.',
    icon: <PlaySquare className="h-6 w-6 text-amber-400" />,
  },
  {
    title: 'Hábitos Vencedores',
    desc: 'O passo a passo científico para ancorar rituais saudáveis ao seu dia a dia, pavimentando o progresso profissional sem fricção.',
    icon: <Star className="h-6 w-6 text-amber-400" />,
  },
  {
    title: 'Planejamento Pessoal',
    desc: 'Aprenda a estruturar seus próximos 365 dias, dividindo grandes aspirações financeiras em projetos táticos semanais totalmente realistas.',
    icon: <CalendarDays className="h-6 w-6 text-amber-400" />,
  },
];

export default function ProductSection({ onOpenCheckout }: ProductSectionProps) {
  return (
    <section id="product_section" className="bg-[#010f25] py-20 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-900/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Intro Grid: Left Mockup, Right Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-amber-500/10 rounded-2xl blur-xl pointer-events-none" />
              <img
                src={mainMockup}
                alt="Mentalidade de Sucesso Mockup"
                className="w-full max-w-[260px] sm:max-w-xs h-auto rounded-xl shadow-2xl border border-white/10 relative z-10 hover:scale-[1.01] transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-center lg:text-left font-sans">
            <span className="text-[10px] font-mono gold-text uppercase tracking-widest font-extrabold px-3 py-1 bg-amber-400/10 border border-amber-400/20 rounded-md inline-block">
              A ARQUITETURA DA VIRADA
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-tight font-serif">
              Apresentamos o Método <br />
              <span className="gold-text italic">
                Mentalidade de Sucesso
              </span>
            </h2>
            <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed font-light">
              <p>
                Este não é mais um livro motivacional genérico ou manual acadêmico denso de autoajuda. O <strong>Método Mentalidade de Sucesso</strong> é um roteiro cirúrgico, estruturado e totalmente focado em mudanças comportamentais aplicáveis.
              </p>
              <p>
                Nós transformamos metodologias de neurociência prática e táticas reais de empreendedores de alto calibre em um conteúdo simples, objetivo e imediato que cabe no seu bolso — e foi projetado exclusivamente para gerar resultados rápidos na sua vida material e profissional.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg">
                <CheckCircle className="h-4 w-4" /> Material Prático e Objetivo
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold gold-text uppercase tracking-widest font-mono bg-amber-400/10 border border-amber-400/20 px-3 py-2 rounded-lg">
                <CheckCircle className="h-4 w-4" /> Transformação Científica
              </div>
            </div>
          </div>

        </div>

        {/* Pillars Cards Grid */}
        <div className="space-y-8 font-sans">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider font-serif">
              Os 6 Pilares de Sustentação do Método
            </h3>
            <p className="text-slate-400 font-light text-xs md:text-sm max-w-lg mx-auto mt-2">
              Cada lição foi milimetricamente ajustada para atacar os sabotadores invisíveis e liberar o seu potencial executor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass hover:bg-white/[0.06] hover:border-[#d4af37]/30 rounded-xl p-6 transition-all duration-300 relative group"
              >
                <div className="h-10 w-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center mb-4 text-amber-400 group-hover:scale-105 transition-transform duration-300">
                  {pillar.icon}
                </div>
                <h4 className="text-base font-bold text-white tracking-tight uppercase mb-2 font-serif group-hover:text-[#d4af37] transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center pt-6">
            <button
              onClick={onOpenCheckout}
              className="inline-flex gold-gradient text-black font-black px-8 py-4.5 rounded-lg text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-yellow-900/20 cursor-pointer"
            >
              Compre Agora por Apenas R$ 14,97
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
