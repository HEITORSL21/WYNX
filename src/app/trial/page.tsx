"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  Zap, CheckCircle, Sparkles, Shield, BarChart3, 
  Users, Clock, ArrowRight, AlertCircle, Lock, 
  Mail, Building, Users as UsersIcon, FileText,
  ExternalLink, ArrowLeft,
  MessageSquare
} from "lucide-react";

type TrialResponse = { 
  sessionId: string; 
  expiresAt: string; 
  email?: string;
  onboardingUrl?: string;
};

type CompanySize = "<50" | "50-500" | "500+" | "";

export default function TrialPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [company, setCompany] = useState("");
  const [companySize, setCompanySize] = useState<CompanySize>("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<TrialResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [emailError, setEmailError] = useState<string | null>(null);

  // Carregar email salvo
  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem("wynx_email");
      if (savedEmail) {
        setEmail(savedEmail);
      }
    } catch (e) {
      // Ignorar erro de localStorage
    }
  }, []);

  // Validação de email
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "E-mail é obrigatório";
    if (!emailRegex.test(email)) return "Por favor, insira um e-mail válido";
    return null;
  };

  // Validação do formulário
  const validateForm = () => {
    const emailValidation = validateEmail(email);
    if (emailValidation) {
      setEmailError(emailValidation);
      return false;
    }
    if (!agree) {
      setErrorMsg("Você precisa aceitar os Termos e Política de Privacidade para continuar.");
      return false;
    }
    return true;
  };

  // Iniciar trial
  async function startTrial() {
    setErrorMsg(null);
    setEmailError(null);

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 800));

      const res = await fetch("/api/trial/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: email.trim().toLowerCase(), 
          company: company.trim(), 
          companySize: companySize || "<50",
          source: "trial_page",
          timestamp: new Date().toISOString()
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Não foi possível iniciar o trial. Por favor, tente novamente.");
      }

      setSuccess(data);
      
      // Salvar email para conveniência futura
      try {
        localStorage.setItem("wynx_email", email.trim());
      } catch (e) {
        // Ignorar erro de localStorage
      }

      // Analytics
      fetch("/api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          event: "trial_started", 
          email: email.trim(),
          companySize,
          sessionId: data.sessionId,
          timestamp: new Date().toISOString()
        }),
      }).catch(() => {});

      // Avançar para próximo passo
      setCurrentStep(2);

    } catch (err: any) {
      setErrorMsg(err.message || "Erro ao iniciar trial. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  // Redirecionar para dashboard
  const goToDashboard = () => {
    if (success?.sessionId) {
      router.push(`/app/dashboard?trial=${success.sessionId}&onboarding=start`);
    }
  };

  // Passos do processo
  const steps = [
    { number: 1, title: "Informações", description: "Preencha seus dados" },
    { number: 2, title: "Confirmação", description: "Trial ativado" },
    { number: 3, title: "Onboarding", description: "Configuração inicial" }
  ];

  // Benefícios do trial
  const trialBenefits = [
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "Dashboard Completo",
      description: "Acesso total a todos os relatórios e análises"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Auditorias Ilimitadas",
      description: "Teste nossas auditorias automáticas"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Gestão de Equipe",
      description: "Até 10 usuários durante o trial"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Suporte Premium",
      description: "Suporte por email e chat em horário comercial"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/20 to-pink-50/20 pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100/10 via-purple-100/10 to-accent-2/5" />
        <div className="container-custom px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-1/20 to-accent-2/20 text-accent-1 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">TESTE GRATUITO • 14 DIAS COMPLETOS</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">
              <span className="text-gradient bg-gradient-to-r from-accent-1 via-purple-400 to-accent-2">
                Experimente o Wynx
              </span>
              <br />
              <span className="text-black">por 14 dias grátis</span>
            </h1>
            
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Descubra como nossa plataforma pode transformar sua operação. 
              <span className="block mt-2 font-semibold text-black">
                Sem compromisso, sem cartão de crédito necessário.
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-white/50 backdrop-blur-sm">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center relative">
              {steps.map((step, index) => (
                <div key={step.number} className="flex flex-col items-center z-10">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    currentStep >= step.number 
                      ? 'bg-gradient-to-r from-accent-1 to-accent-2 text-black' 
                      : 'bg-gray-200 text-gray-400'
                  }`}>
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <span className="font-display font-bold text-lg">{step.number}</span>
                    )}
                  </div>
                  <span className={`text-sm font-medium ${
                    currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                  <span className="text-xs text-gray-500">{step.description}</span>
                </div>
              ))}
              {/* Progress line */}
              <div className="absolute top-6 left-12 right-12 h-0.5 bg-gray-200 -z-10">
                <motion.div 
                  className="h-full bg-gradient-to-r from-accent-1 to-accent-2"
                  initial={{ width: "0%" }}
                  animate={{ width: currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Benefits */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2"
              >
                {currentStep === 1 ? (
                  <div className="bg-white rounded-3xl shadow-2xl p-8">
                    <div className="mb-8">
                      <h2 className="text-2xl font-display font-bold mb-2">
                        Comece seu trial agora
                      </h2>
                      <p className="text-gray-600">
                        Preencha o formulário abaixo para acessar todas as funcionalidades por 14 dias.
                      </p>
                    </div>

                    <form 
                      onSubmit={(e) => { e.preventDefault(); startTrial(); }}
                      className="space-y-6"
                      aria-label="Formulário de início de trial"
                    >
                      {/* Email */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Mail className="w-4 h-4" />
                          E-mail corporativo *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setEmailError(null);
                          }}
                          onBlur={() => setEmailError(validateEmail(email))}
                          required
                          aria-required="true"
                          aria-invalid={!!emailError}
                          aria-describedby="email-error"
                          className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-accent-1 focus:border-transparent outline-none transition-all ${
                            emailError ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="seu.email@empresa.com"
                        />
                        {emailError && (
                          <p id="email-error" className="mt-2 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {emailError}
                          </p>
                        )}
                      </div>

                      {/* Company */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Building className="w-4 h-4" />
                          Empresa (opcional)
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-accent-1 focus:border-transparent outline-none"
                          placeholder="Nome da sua empresa"
                        />
                      </div>

                      {/* Company Size */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <UsersIcon className="w-4 h-4" />
                          Tamanho da empresa *
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {["<50", "50-500", "500+"].map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setCompanySize(size as CompanySize)}
                              className={`py-3 rounded-xl border transition-all text-sm font-medium ${
                                companySize === size
                                  ? 'border-accent-1 bg-accent-1/10 text-accent-1'
                                  : 'border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              {size === "<50" ? "Menos de 50" : 
                               size === "50-500" ? "50 - 500" : 
                               "500+ funcionários"}
                            </button>
                          ))}
                        </div>
                        {!companySize && (
                          <p className="mt-2 text-sm text-gray-500">
                            Selecione o tamanho da sua empresa
                          </p>
                        )}
                      </div>

                      {/* Terms */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-start gap-3">
                          <input
                            id="agree-terms"
                            type="checkbox"
                            checked={agree}
                            onChange={(e) => setAgree(e.target.checked)}
                            className="mt-1 h-5 w-5 rounded border-gray-300 text-accent-1 focus:ring-accent-1"
                            aria-describedby="terms-description"
                          />
                          <label htmlFor="agree-terms" className="text-sm text-gray-700">
                            Eu concordo com os{" "}
                            <Link href="/termos" className="text-accent-1 font-medium hover:underline">
                              Termos de Serviço
                            </Link>{" "}
                            e a{" "}
                            <Link href="/privacidade" className="text-accent-1 font-medium hover:underline">
                              Política de Privacidade
                            </Link>
                            . Estou ciente de que receberei comunicações sobre o produto.
                            <span id="terms-description" className="block text-gray-500 mt-1">
                              Seus dados estão protegidos e nunca serão compartilhados com terceiros.
                            </span>
                          </label>
                        </div>
                      </div>

                      {/* Error Message */}
                      <AnimatePresence>
                        {errorMsg && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            role="alert"
                            aria-live="assertive"
                            className="p-4 bg-red-50 border border-red-200 rounded-xl"
                          >
                            <div className="flex items-center gap-3">
                              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                              <p className="text-red-700 text-sm">{errorMsg}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* CTA Button */}
                      <div className="pt-6">
                        <button
                          type="submit"
                          disabled={loading || !email || !companySize || !agree}
                          className={`w-full py-4 rounded-xl font-bold text-lg transition-all relative overflow-hidden group ${
                            loading || !email || !companySize || !agree
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              : 'btn-primary'
                          }`}
                        >
                          {loading ? (
                            <div className="flex items-center justify-center gap-3">
                              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                              Iniciando seu trial...
                            </div>
                          ) : (
                            <>
                              <span className="relative z-10">Iniciar Trial de 14 Dias</span>
                              <ArrowRight className="absolute right-6 top-1/2 transform -translate-y-1/2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </button>
                        
                        <div className="mt-4 text-center">
                          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                            <Lock className="w-4 h-4" />
                            <span>Seus dados estão seguros • Criptografia SSL</span>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                ) : (
                  // Success State
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl shadow-2xl p-8 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    
                    <h2 className="text-3xl font-display font-bold mb-4">
                      Trial ativado com sucesso! 🎉
                    </h2>
                    
                    <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                      Parabéns! Agora você tem acesso completo a todas as funcionalidades do Wynx pelos próximos 14 dias.
                    </p>

                    {/* Session Info */}
                    <div className="bg-gray-50 rounded-xl p-6 mb-8 max-w-lg mx-auto">
                      <div className="text-left space-y-4">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">ID da sessão</div>
                          <div className="font-mono text-sm bg-gray-100 px-4 py-2 rounded-lg break-all">
                            {success?.sessionId}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Expira em</div>
                          <div className="font-medium">
                            {success?.expiresAt ? new Date(success.expiresAt).toLocaleDateString('pt-BR', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                            }) : '—'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 mb-1">E-mail de acesso</div>
                          <div className="font-medium">{email}</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button
                        onClick={goToDashboard}
                        className="btn-primary px-8 py-4 text-lg font-semibold group"
                      >
                        Acessar Dashboard
                        <ExternalLink className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                      
                      <Link
                        href="/demo"
                        className="btn-secondary px-8 py-4 text-lg font-semibold"
                      >
                        Ver Demonstração Guiada
                      </Link>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-200">
                      <h3 className="font-display font-bold text-lg mb-4">
                        Próximos passos recomendados:
                      </h3>
                      <div className="grid md:grid-cols-3 gap-4 text-left">
                        <div className="bg-purple-50 rounded-xl p-4">
                          <div className="text-purple-600 font-bold text-sm mb-2">1. Tour inicial</div>
                          <p className="text-sm text-gray-600">Explore o dashboard com nosso tour guiado</p>
                        </div>
                        <div className="bg-pink-50 rounded-xl p-4">
                          <div className="text-pink-600 font-bold text-sm mb-2">2. Configurar equipe</div>
                          <p className="text-sm text-gray-600">Adicione até 10 usuários para testar colaboração</p>
                        </div>
                        <div className="bg-blue-50 rounded-xl p-4">
                          <div className="text-blue-600 font-bold text-sm mb-2">3. Importar dados</div>
                          <p className="text-sm text-gray-600">Use nossa ferramenta de importação para começar rápido</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Right Column - Benefits & Features */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                {/* Benefits Card */}
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 text-white">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-accent-1" />
                    <span className="text-sm font-semibold text-accent-1">TUDO INCLUÍDO</span>
                  </div>
                  
                  <h3 className="text-xl font-display font-bold mb-6">
                    O que você vai experimentar:
                  </h3>
                  
                  <div className="space-y-4">
                    {trialBenefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                          {benefit.icon}
                        </div>
                        <div>
                          <div className="font-medium">{benefit.title}</div>
                          <div className="text-sm text-gray-300">{benefit.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold">14 dias</div>
                        <div className="text-sm text-gray-300">para testar tudo</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">R$ 0</div>
                        <div className="text-sm text-gray-300">totalmente grátis</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FAQ Mini */}
                <div className="bg-white rounded-3xl shadow-lg p-6">
                  <h4 className="font-display font-bold mb-4">Perguntas frequentes</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="font-medium text-sm mb-1">Preciso de cartão de crédito?</div>
                      <p className="text-gray-600 text-sm">Não! O trial é totalmente gratuito e não requer cartão de crédito.</p>
                    </div>
                    <div>
                      <div className="font-medium text-sm mb-1">O que acontece após 14 dias?</div>
                      <p className="text-gray-600 text-sm">Seu acesso será pausado. Você pode escolher um plano para continuar.</p>
                    </div>
                    <div>
                      <div className="font-medium text-sm mb-1">Posso cancelar a qualquer momento?</div>
                      <p className="text-gray-600 text-sm">Sim! O cancelamento é instantâneo e sem complicações.</p>
                    </div>
                  </div>
                  
                  <Link 
                    href="/faq" 
                    className="mt-4 inline-flex items-center gap-1 text-sm text-accent-1 font-medium hover:underline"
                  >
                    Ver todas as FAQs
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {/* Security Badge */}
                <div className="bg-gradient-to-r from-accent-1/10 to-accent-2/10 rounded-3xl p-6 border border-accent-1/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="w-5 h-5 text-accent-1" />
                    <span className="font-bold text-gray-900">Segurança garantida</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Seus dados são protegidos com criptografia de ponta a ponta e nunca são compartilhados com terceiros.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Back to Pricing Link */}
            <div className="mt-12 text-center">
              <Link 
                href="/precos" 
                className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar para comparação de planos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-8">
              Empresas que começaram pelo <span className="text-gradient">trial gratuito</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-accent-1 mb-2">92%</div>
                <p className="text-gray-600">dos usuários continuam após o trial</p>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-accent-1 mb-2">24h</div>
                <p className="text-gray-600">tempo médio para primeira importação</p>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-accent-1 mb-2">4.8/5</div>
                <p className="text-gray-600">satisfação durante período de trial</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="container-custom px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-display font-bold mb-6">
              Ainda com dúvidas?
            </h2>
            <p className="text-gray-600 mb-8">
              Fale com nosso time de especialistas para entender como o Wynx pode se adaptar às suas necessidades específicas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contato"
                className="btn-primary px-8 py-4"
              >
                <MessageSquare className="inline mr-2 w-5 h-5" />
                Falar com Especialista
              </Link>
              <Link
                href="/demo"
                className="btn-secondary px-8 py-4"
              >
                <Zap className="inline mr-2 w-5 h-5" />
                Ver Demonstração
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
