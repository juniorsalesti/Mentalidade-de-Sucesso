import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckoutState } from './types.ts';

// Import Section Components
import Hero from './components/Hero.tsx';
import PainSection from './components/PainSection.tsx';
import TransitionSection from './components/TransitionSection.tsx';
import ProductSection from './components/ProductSection.tsx';
import ContentModules from './components/ContentModules.tsx';
import BonusSection from './components/BonusSection.tsx';
import BenefitsSection from './components/BenefitsSection.tsx';
import OfferSection from './components/OfferSection.tsx';
import GarantiaSection from './components/GarantiaSection.tsx';
import FAQSection from './components/FAQSection.tsx';
import FooterSection from './components/FooterSection.tsx';
import CheckoutModal from './components/CheckoutModal.tsx';

// Icons for the floating CTA sticky bar (to maximize conversion on mobile scrolls)
import { ShoppingCart } from 'lucide-react';

export default function App() {
  const [checkoutState, setCheckoutState] = useState<CheckoutState>({
    isOpen: false,
    productName: 'Método Mentalidade de Sucesso',
    price: 14.97,
    hasOrderBump: false,
    orderBumpPrice: 4.90,
  });

  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    document.title = "Mentalidade de Sucesso";
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenCheckout = () => {
    try {
      if (window.top) {
        window.top.location.href = 'https://pay.kiwify.com.br/GgRvsxt';
      } else {
        window.location.href = 'https://pay.kiwify.com.br/GgRvsxt';
      }
    } catch (err) {
      window.location.href = 'https://pay.kiwify.com.br/GgRvsxt';
    }
  };

  const handleCloseCheckout = () => {
    setCheckoutState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[#010f25] text-white flex flex-col justify-between selection:bg-amber-400 selection:text-slate-900">
      
      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#010f25]/90 backdrop-blur-md border-b border-white/5 py-3 px-4 sm:py-4 sm:px-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="w-5 h-5 sm:w-6 sm:h-6 gold-gradient rounded-full shrink-0"></div>
            <span className="text-sm sm:text-lg md:text-xl font-extrabold tracking-tight sm:tracking-tighter font-sans uppercase">
              <span className="hidden min-[400px]:inline">MENTALIDADE</span>
              <span className="inline min-[400px]:hidden">M.</span>
              <span className="gold-text">SUCESSO</span>
            </span>
          </div>
          <button
            onClick={handleOpenCheckout}
            className="gold-gradient text-black font-black text-[10px] sm:text-[11px] px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg leading-tight uppercase tracking-widest transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer flex items-center gap-1 sm:gap-1.5 shadow-md shadow-yellow-950/20 shrink-0"
          >
            <ShoppingCart className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span className="hidden min-[480px]:inline">Adquirir • </span>R$ 14,97
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 pb-16 md:pb-0">
        {/* HERO SECTION */}
        <Hero onOpenCheckout={handleOpenCheckout} />

        {/* PAIN SECTION */}
        <PainSection />

        {/* TRANSITION SECTION */}
        <TransitionSection />

        {/* PRODUCT IN DEPTH SECTION */}
        <ProductSection onOpenCheckout={handleOpenCheckout} />

        {/* DETAILED CONTENT INDEX MODULES */}
        <ContentModules />

        {/* EXCLUSIVE ACCELERATOR BONUSES */}
        <BonusSection onOpenCheckout={handleOpenCheckout} />

        {/* WHAT CHANGES BENEFIT CHECK LIST */}
        <BenefitsSection />

        {/* CORE CONVERTING OFFERS CHART */}
        <OfferSection onOpenCheckout={handleOpenCheckout} />

        {/* RISK EXCLUSION WARRANTY BOX */}
        <GarantiaSection />

        {/* ACCORDION FAQ */}
        <FAQSection />

        {/* LAST PITCH CALL TO ACTION FOOTER HERO */}
        <FooterSection onOpenCheckout={handleOpenCheckout} />
      </main>

      {/* SECURE INTERACTIVE CHECKOUT SYSTEM OVERLAY POPUP */}
      <AnimatePresence>
        {checkoutState.isOpen && (
          <CheckoutModal
            isOpen={checkoutState.isOpen}
            onClose={handleCloseCheckout}
            checkoutState={checkoutState}
            setCheckoutState={setCheckoutState}
          />
        )}
      </AnimatePresence>

      {/* Persistent Bottom Mobile Floating CTA Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-[#010915]/95 backdrop-blur-md border-t border-[#d4af37]/35 px-4 py-3 sm:py-3.5 shadow-[0_-10px_30px_rgba(0,0,0,0.6)] md:hidden flex items-center justify-between gap-4 font-sans"
          >
            <div className="flex flex-col shrink-0">
              <span className="text-[9px] uppercase font-bold text-[#d4af37] tracking-wider leading-none">Acesso Imediato</span>
              <span className="text-xs text-slate-400 font-light mt-0.5 whitespace-nowrap leading-none">Vitalício</span>
              <span className="text-sm font-extrabold gold-text leading-none mt-1">R$ 14,97</span>
            </div>
            <button
              onClick={handleOpenCheckout}
              className="flex-1 gold-gradient text-black font-black text-[11px] py-3.5 rounded-lg tracking-widest uppercase transition-all duration-300 shadow-md shadow-yellow-950/20 text-center flex items-center justify-center gap-1.5 active:scale-95"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              QUERO ADQUIRIR AGORA
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
