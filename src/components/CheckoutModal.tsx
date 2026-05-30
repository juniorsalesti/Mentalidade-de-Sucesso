import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Clock, QrCode, CreditCard, Copy, Check, Sparkles, ShoppingBag } from 'lucide-react';
import { CheckoutState, UserFormData } from '../types.ts';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutState: CheckoutState;
  setCheckoutState: React.Dispatch<React.SetStateAction<CheckoutState>>;
}

export default function CheckoutModal({ isOpen, onClose, checkoutState, setCheckoutState }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Dados, 2: Pagamento, 3: Sucesso
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'pix',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(599); // 10 minutos
  const [pixCopied, setPixCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Contador de urgência
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleMethodChange = (method: 'pix' | 'card') => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  const validateStep1 = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Nome completo é obrigatório';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Insira um e-mail válido';
    if (!formData.phone.trim()) errors.phone = 'Telefone é obrigatório';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const validateStep2 = () => {
    if (formData.paymentMethod === 'pix') return true;
    const errors: Record<string, string> = {};
    if (!formData.cardName?.trim()) errors.cardName = 'Nome no cartão é obrigatório';
    if (!formData.cardNumber?.trim() || formData.cardNumber.replace(/\s/g, '').length < 16) {
      errors.cardNumber = 'Cartão de crédito inválido (16 dígitos)';
    }
    if (!formData.cardExpiry?.trim() || !formData.cardExpiry.includes('/')) {
      errors.cardExpiry = 'Validade inválida (MM/AA)';
    }
    if (!formData.cardCvv?.trim() || formData.cardCvv.length < 3) {
      errors.cardCvv = 'CVV inválido';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setStep(3);
      }, 1500); // Simula processamento
    }
  };

  const handleCopyPix = () => {
    const pixCode = '00020101021226830014br.gov.bcb.pix2561api.itau.com.br/qr/v2/cobv/mentalidadedesucesso1500';
    navigator.clipboard.writeText(pixCode);
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 3000);
  };

  const finalPrice = checkoutState.price + (checkoutState.hasOrderBump ? checkoutState.orderBumpPrice : 0);

  if (!isOpen) return null;

  return (
    <div id="checkout_modal_container" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        id="checkout_modal"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-lg bg-[#010915] border border-[#d4af37]/35 rounded-2xl shadow-2xl overflow-hidden text-white font-sans"
      >
        {/* Top Highlight Stripe */}
        <div className="h-1.5 gold-gradient w-full" />

        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-semibold">Oferta Segura Ativa</span>
          </div>
          <button
            id="close_checkout_btn"
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Urgency & Summary Ribbon */}
        {step !== 3 && (
          <div className="bg-amber-500/10 border-b border-amber-500/10 px-6 py-2.5 flex items-center justify-between text-xs text-amber-300 font-mono">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 animate-pulse" />
              <span>Conclua seu pedido antes que expire:</span>
            </div>
            <span className="font-bold tracking-wider">{formatTime(timeLeft)}</span>
          </div>
        )}

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <ShoppingBag className="text-amber-400 h-5 w-5" />
                DADOS DE FATURAMENTO
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Preencha seus dados reais abaixo para receber o material com segurança. Seu e-mail será o seu login na plataforma.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ex: João da Silva"
                    className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors"
                  />
                  {formErrors.name && (
                    <span className="text-xs text-rose-400 mt-1 block font-medium">{formErrors.name}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Seu Melhor E-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Ex: seuemail@gmail.com"
                    className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors"
                  />
                  {formErrors.email && (
                    <span className="text-xs text-rose-400 mt-1 block font-medium">{formErrors.email}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">WhatsApp / Celular com DDD</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Ex: (11) 99999-9999"
                    className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3.5 py-2.5 text-white placeholder-slate-500 outline-none transition-colors"
                  />
                  {formErrors.phone && (
                    <span className="text-xs text-rose-400 mt-1 block font-medium">{formErrors.phone}</span>
                  )}
                </div>
              </div>

              {/* Order Bump Section */}
              <div className="border border-amber-500/30 bg-amber-500/5 rounded-xl p-4.5 mt-5">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="order_bump_checkbox"
                    checked={checkoutState.hasOrderBump}
                    onChange={(e) =>
                      setCheckoutState((prev) => ({ ...prev, hasOrderBump: e.target.checked }))
                    }
                    className="mt-1 h-4 w-4 text-amber-500 bg-slate-900 border-white/15 rounded focus:ring-0 cursor-pointer accent-amber-500"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="bg-amber-400 text-[#010f25] text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">
                        RECOMENDADO
                      </span>
                      <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-tight">
                        Adicionar: Bônus VIP Ouro
                      </h4>
                    </div>
                    <p className="text-xs text-slate-300 font-medium">
                      Plano de Ação 30 Dias + 50 Frases de Mudança Mental por apenas mais R$ 4,90!
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Duplique sua velocidade de transformação com o caderno tático definitivo.
                    </p>
                  </div>
                </div>
              </div>

              {/* Price Row */}
              <div className="flex justify-between items-center py-2.5 border-t border-white/5 mt-4">
                <span className="text-sm text-slate-300 font-medium">Total a pagar hoje:</span>
                <span className="text-xl font-black text-amber-400">
                  R$ {finalPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <button
                type="submit"
                className="w-full group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3.5 rounded-lg text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 transition-all duration-300"
                id="submit_step1_btn"
              >
                IR PARA O PAGAMENTO
                <Check className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-slate-400 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" /> Site Seguro
                </span>
                <span>•</span>
                <span>Garantia de 7 Dias Incondicional</span>
              </div>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white tracking-tight flex items-center justify-between">
                <span>FORMA DE PAGAMENTO</span>
                <span className="text-xs text-slate-400 font-normal">Passo 2 de 2</span>
              </h3>

              {/* Method Switcher */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#0a1e3b] rounded-lg border border-white/5">
                <button
                  type="button"
                  onClick={() => handleMethodChange('pix')}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-all ${
                    formData.paymentMethod === 'pix'
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <QrCode className="h-4 w-4" />
                  Pagar via Pix
                </button>
                <button
                  type="button"
                  onClick={() => handleMethodChange('card')}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-all ${
                    formData.paymentMethod === 'card'
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Cartão de Crédito
                </button>
              </div>

              {formData.paymentMethod === 'pix' ? (
                /* PIX CONTAINER */
                <div className="space-y-4 pt-1 flex flex-col items-center">
                  <div className="p-3 bg-white rounded-xl shadow-inner border-2 border-amber-400/50">
                    {/* Simulated Pix QR Code QR standard format */}
                    <div className="w-40 h-40 bg-slate-100 flex items-center justify-center relative">
                      <QrCode className="h-32 w-32 text-[#010f25]" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/5">
                        <span className="bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] tracking-wider font-mono">
                          R$ {finalPrice.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center space-y-1">
                    <p className="text-xs text-white font-semibold">Instruções para pagamento via Pix:</p>
                    <p className="text-[11px] text-slate-300 max-w-xs leading-relaxed">
                      1. Abra o app do seu banco.<br />
                      2. Escolha "Pagar com Pix" e después "Pix Copie e Cole" ou escaneie o código.<br />
                      3. Confirme os dados e conclua o pagamento. O acesso é instantâneo.
                    </p>
                  </div>

                  <div className="w-full space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyPix}
                      className="w-full bg-[#0a1e3b] hover:bg-[#0c2448] text-amber-300 font-bold py-3 px-4 rounded-lg text-xs tracking-wider border border-amber-400/30 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      {pixCopied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          CÓDIGO COPIADO COM SUCESSO!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          COPIAR CÓDIGO PIX COPIE E COLE
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProcessing(true);
                        setTimeout(() => {
                          setIsProcessing(false);
                          setStep(3);
                        }, 1200);
                      }}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 rounded-lg text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 active:scale-95"
                    >
                      {isProcessing ? 'CONFIRMANDO PAGAMENTO...' : 'SIMULAR CONFIRMAÇÃO DE PAGAMENTO PIX'}
                    </button>
                  </div>
                </div>
              ) : (
                /* CREDIT CARD CONTAINER */
                <form onSubmit={handlePaymentSubmit} className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Nome titular como escrito no cartão</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName || ''}
                      onChange={handleInputChange}
                      placeholder="Ex: JOAO R SILVA"
                      className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3 py-2 text-white placeholder-slate-500 outline-none uppercase font-mono"
                    />
                    {formErrors.cardName && (
                      <span className="text-xs text-rose-400 mt-0.5 block">{formErrors.cardName}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Número do Cartão de Crédito</label>
                    <input
                      type="text"
                      name="cardNumber"
                      maxLength={19}
                      value={formData.cardNumber || ''}
                      onChange={(e) => {
                        // Formata como 0000 0000 0000 0000
                        const val = e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
                        setFormData((prev) => ({ ...prev, cardNumber: val }));
                        if (formErrors.cardNumber) setFormErrors((p) => ({ ...p, cardNumber: '' }));
                      }}
                      placeholder="4000 1234 5678 9010"
                      className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3 py-2 text-white placeholder-slate-500 outline-none font-mono"
                    />
                    {formErrors.cardNumber && (
                      <span className="text-xs text-rose-400 mt-0.5 block">{formErrors.cardNumber}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Validade (MM/AA)</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        maxLength={5}
                        placeholder="12/28"
                        value={formData.cardExpiry || ''}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, '');
                          if (val.length > 2) {
                            val = val.substring(0, 2) + '/' + val.substring(2, 4);
                          }
                          setFormData((prev) => ({ ...prev, cardExpiry: val }));
                          if (formErrors.cardExpiry) setFormErrors((p) => ({ ...p, cardExpiry: '' }));
                        }}
                        className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3 py-2 text-white placeholder-slate-500 outline-none font-mono"
                      />
                      {formErrors.cardExpiry && (
                        <span className="text-xs text-rose-400 mt-0.5 block">{formErrors.cardExpiry}</span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">CVV</label>
                      <input
                        type="password"
                        name="cardCvv"
                        maxLength={4}
                        placeholder="123"
                        value={formData.cardCvv || ''}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setFormData((prev) => ({ ...prev, cardCvv: val }));
                          if (formErrors.cardCvv) setFormErrors((p) => ({ ...p, cardCvv: '' }));
                        }}
                        className="w-full text-sm bg-[#0a1e3b] border border-white/10 focus:border-amber-400/50 rounded-lg px-3 py-2 text-white placeholder-slate-500 outline-none font-mono"
                      />
                      {formErrors.cardCvv && (
                        <span className="text-xs text-rose-400 mt-0.5 block">{formErrors.cardCvv}</span>
                      )}
                    </div>
                  </div>

                  {/* Summary & Guarantee line */}
                  <div className="bg-slate-900/40 p-2.5 rounded-lg border border-white/5 flex items-center justify-between text-xs mt-2">
                    <span className="text-slate-300">Total a ser debitado:</span>
                    <span className="text-sm font-bold text-amber-300">R$ {finalPrice.toFixed(2).replace('.', ',')}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-4 rounded-lg text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 active:scale-95 disabled:opacity-50"
                  >
                    {isProcessing ? 'PROCESSANDO TRANSAÇÃO SECURA...' : 'CONCLUIR MINHA COMPRA AGORA'}
                  </button>

                  <div className="flex items-center justify-center gap-4 text-[10px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3 text-emerald-500" /> Transação Criptografada SSL
                    </span>
                  </div>
                </form>
              )}

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-slate-400 hover:text-white text-xs font-medium text-center hover:underline pt-1 cursor-pointer block"
              >
                ← Voltar para dados cadastrais
              </button>
            </div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-6 space-y-5"
            >
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/20">
                <Check className="h-8 w-8 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest font-mono text-emerald-400 font-extrabold flex items-center justify-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 animate-bounce" />
                  PAGAMENTO SIMULADO COM SUCESSO!
                </span>
                <h3 className="text-2xl font-black text-white leading-tight uppercase tracking-tight">
                  PARABÉNS PELA SUA DECISÃO!
                </h3>
                <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                  Sua jornada para reprogramar sua mente rumo ao crescimento exponencial começou.
                </p>
              </div>

              <div className="bg-[#0a1e3b] p-4 rounded-xl border border-white/5 space-y-3 shadow-inner max-w-sm mx-auto text-left">
                <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Como acessar seu conteúdo:</h4>
                <ol className="text-xs text-slate-300 space-y-2 list-decimal list-inside font-medium leading-relaxed">
                  <li>
                    Enviamos um e-mail de boas-vindas com o assunto <strong className="text-white">"Acesso: Método Mentalidade de Sucesso"</strong> para o endereço: <br />
                    <strong className="text-amber-400 font-mono text-[11px] break-all">{formData.email || 'seuemail@gmail.com'}</strong>.
                  </li>
                  <li>
                    Abra o e-mail, clique no link de ativação e crie sua senha da área de membros.
                  </li>
                  <li>
                    O PDF Premium principal, o Plano de Ação 30 Dias, o compêndio de 50 Frases e o estudo de Hábitos já estarão liberados para leitura imediata.
                  </li>
                </ol>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setStep(1);
                    setTimeLeft(599);
                  }}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-3 px-8 rounded-lg text-xs uppercase tracking-wider cursor-pointer shadow-md transition-all duration-300 hover:shadow-amber-400/25 active:scale-95"
                >
                  Concluir e voltar à página
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
