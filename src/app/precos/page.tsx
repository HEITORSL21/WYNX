"use client";

import Floating3DCard from "@/components/pricing/Floating3DCard";
import MobileFloatingCard from "@/components/pricing/MobileFloatingCard";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle, Star, Zap, Shield, Users, BarChart3, 
  Globe, Lock, Cloud, MessageSquare, Clock, Award,
  TrendingUp, HelpCircle, ChevronRight, Sparkles,
  CreditCard, RefreshCw, Headphones, Rocket
} from "lucide-react";
import BillingToggle from "@/components/pricing/BillingToggle";
import PricingCard from "@/components/pricing/PricingCard";
import ComparisonTable from "@/components/pricing/ComparisonTable";
import FAQ from "@/components/pricing/FAQ";
import TestimonialCard from "@/components/pricing/TestimonialCard";


type Plan = {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  features: string[];
  highlightedFeatures: { icon: React.ReactNode; text: string }[];
  ctaText: string;
  ctaVariant: "primary" | "secondary" | "outline";
  popular?: boolean;
  enterprise?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Para começar sua transformação digital",
    priceMonthly: 149,
    priceAnnual: 119, // ~20% de desconto
    features: [
      "Até 1.000 SKUs",
      "Dashboard básico",
      "Relatórios mensais",
      "1 usuário administrador",
      "Suporte por email",
      "Integrações básicas",
      "Backup mensal",
      "Auditorias trimestrais"
    ],
    highlightedFeatures: [
      { icon: <Zap className="w-4 h-4" />, text: "Setup em 24h" },
      { icon: <Cloud className="w-4 h-4" />, text: "1GB de armazenamento" },
      { icon: <Clock className="w-4 h-4" />, text: "Uptime 99.5%" }
    ],
    ctaText: "Começar Demo Gratuita",
    ctaVariant: "secondary"
  },
  {
    id: "business",
    name: "Business",
    tagline: "Para operações em crescimento",
    priceMonthly: 499,
    priceAnnual: 399, // ~20% de desconto
    features: [
      "Até 50.000 SKUs",
      "Dashboard avançado",
      "Relatórios em tempo real",
      "Até 10 usuários",
      "Suporte prioritário 12/5",
      "APIs completas",
      "Backup semanal",
      "Auditorias mensais",
      "Exportação de dados",
      "Alertas personalizados"
    ],
    highlightedFeatures: [
      { icon: <TrendingUp className="w-4 h-4" />, text: "Analytics avançados" },
      { icon: <BarChart3 className="w-4 h-4" />, text: "KPIs personalizados" },
      { icon: <Users className="w-4 h-4" />, text: "Gestão de equipe" }
    ],
    ctaText: "Testar 14 Dias Grátis",
    ctaVariant: "primary",
    popular: true
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Para operações de grande escala",
    priceMonthly: 1299,
    priceAnnual: 1039, // ~20% de desconto
    features: [
      "SKUs ilimitados",
      "Dashboard personalizado",
      "Relatórios preditivos",
      "Usuários ilimitados",
      "Suporte 24/7 dedicado",
      "SLA 99.9%",
      "Integração personalizada",
      "Gerente de conta dedicado",
      "Onboarding premium",
      "Conformidade regulatória",
      "Backup diário",
      "Auditorias semanais"
    ],
    highlightedFeatures: [
      { icon: <Shield className="w-4 h-4" />, text: "Segurança enterprise" },
      { icon: <Globe className="w-4 h-4" />, text: "Multi-região" },
      { icon: <Award className="w-4 h-4" />, text: "Certificação SOC 2" }
    ],
    ctaText: "Falar com Vendas",
    ctaVariant: "outline",
    enterprise: true
  },
];

export default function PricingPage() {
  const router = useRouter();
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Carregar preferência salva
  useEffect(() => {
    try {
      const savedBilling = localStorage.getItem("wynx_billing") as "monthly" | "annual";
      if (savedBilling) {
        setBilling(savedBilling);
      }
    } catch (e) {
      // Ignorar erros de localStorage
    }
  }, []);

  // Salvar preferência
  const toggleBilling = (next: "monthly" | "annual") => {
    setBilling(next);
    try {
      localStorage.setItem("wynx_billing", next);
    } catch (e) {
      // Ignorar erros de localStorage
    }
  };

  // Processar checkout
  const handleCheckout = async (planId: string) => {
    setLoadingPlan(planId);
    setSelectedPlan(planId);

    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 800));

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          planId, 
          billing,
          timestamp: new Date().toISOString()
        }),
      });

      if (!res.ok) throw new Error("Falha no checkout");

      const data = await res.json();

      // Analytics
      fetch("/api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          event: "checkout_initiated", 
          planId, 
          billing,
          revenue: billing === "monthly" 
            ? PLANS.find(p => p.id === planId)?.priceMonthly 
            : PLANS.find(p => p.id === planId)?.priceAnnual
        }),
      }).catch(console.error);

      // Mostrar sucesso
      setShowSuccess(true);
      
      // Redirecionar após delay
      setTimeout(() => {
        if (planId === "enterprise") {
          router.push("/contato?source=pricing&plan=enterprise");
        } else {
          window.location.href = data.checkoutUrl || `/signup?plan=${planId}&billing=${billing}`;
        }
      }, 1500);

    } catch (err) {
      console.error(err);
      alert("Erro ao processar sua solicitação. Por favor, tente novamente.");
    } finally {
      setLoadingPlan(null);
    }
  };

  // Calcular economia anual
  const calculateAnnualSavings = (plan: Plan) => {
    const monthlyTotal = plan.priceMonthly * 12;
    const annualPrice = plan.priceAnnual * 12;
    return monthlyTotal - annualPrice;
  };

  return (
    <>
      {/* Notificação de Sucesso */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
              <Sparkles className="w-5 h-5" />
              <div>
                <p className="font-bold">Redirecionando para checkout...</p>
                <p className="text-sm opacity-90">Prepare seus dados de pagamento</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-pink-50/30 pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 md:py-24">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100/10 via-purple-100/10 to-accent-2/5" />
          <div className="container-custom px-4 md:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-1/20 to-accent-2/20 text-accent-1 px-4 py-2 rounded-full mb-6">
                <Rocket className="w-4 h-4" />
                <span className="text-sm font-semibold">PREÇOS TRANSPARENTES • SEM SURPRESAS</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
                <span className="text-gradient bg-gradient-to-r from-accent-1 via-purple-400 to-accent-2">
                  Preços que
                </span>
                <br />
                <span className="text-black">aceleram seu negócio</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
                Escolha o plano perfeito para sua operação. Todos incluem nossa tecnologia de ponta, 
                suporte especializado e a confiança que só o Wynx oferece.
              </p>
              
              <div className="flex items-center justify-center gap-4 mb-12">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Sem setup fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Cancelamento a qualquer momento</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Segurança enterprise-grade</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Billing Toggle */}
        <section className="py-8 bg-white/50 backdrop-blur-sm">
          <div className="container-custom px-4 md:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col items-center gap-6">
                <BillingToggle billing={billing} onChange={toggleBilling} />
                
                {billing === "annual" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="font-semibold text-green-700">
                        🎉 Economize até 20% com o plano anual!
                      </span>
                      <div className="text-sm text-green-600">
                        + 2 meses grátis em alguns planos
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-16">
          <div className="container-custom px-4 md:px-8">
            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {PLANS.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <div className="bg-gradient-to-r from-accent-1 to-accent-2 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 shadow-lg">
                        <Star className="w-4 h-4 fill-current" />
                        MAIS POPULAR
                      </div>
                    </div>
                  )}
                  
                  <PricingCard
                    plan={plan}
                    billing={billing}
                    onCTA={() => handleCheckout(plan.id)}
                    loading={loadingPlan === plan.id}
                    calculateSavings={calculateAnnualSavings}
                  />
                </motion.div>
              ))}
            </div>

            {/* Plano Personalizado */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-4xl mx-auto mt-12"
            >
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-3xl p-8 md:p-12 text-white">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-4">
                      <Sparkles className="w-4 h-4" />
                      <span className="text-sm font-medium">SOLUÇÃO PERSONALIZADA</span>
                    </div>
                    <h3 className="text-3xl font-display font-bold mb-4">
                      Precisa de algo específico?
                    </h3>
                    <p className="text-gray-300 mb-6">
                      Para operações com necessidades específicas, oferecemos planos 
                      totalmente customizados com funcionalidades sob medida.
                    </p>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-accent-1" />
                        <span>Desenvolvimento customizado</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-accent-1" />
                        <span>Integração com sistemas legados</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-accent-1" />
                        <span>Treinamento in-company</span>
                      </li>
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="mb-6">
                      <div className="text-5xl font-bold mb-2">Custom</div>
                      <p className="text-gray-300">Preço sob consulta</p>
                    </div>
                    <button
                      onClick={() => router.push("/contato?source=pricing_custom")}
                      className="btn-primary px-8 py-4 text-lg font-semibold w-full"
                    >
                      <MessageSquare className="inline mr-2 w-5 h-5" />
                      Solicitar Orçamento
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="container-custom px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                Compare todos os <span className="text-gradient">recursos</span>
              </h2>
              <p className="text-xl text-gray-600">
                Veja detalhadamente o que cada plano inclui
              </p>
            </div>
            <ComparisonTable plans={PLANS} billing={billing} />
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16">
          <div className="container-custom px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-4">
                  <HelpCircle className="w-4 h-4" />
                  <span className="text-sm font-semibold">TIRANDO DÚVIDAS</span>
                </div>
                <h2 className="text-4xl font-display font-bold mb-4">
                  Perguntas <span className="text-gradient">frequentes</span>
                </h2>
                <p className="text-gray-600">
                  Encontre respostas para as dúvidas mais comuns sobre nossos planos
                </p>
              </div>
              <FAQ />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container-custom px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl font-display font-bold mb-4">
                Empresas que <span className="text-gradient">confiam no Wynx</span>
              </h2>
              <p className="text-gray-600">
                Veja o que nossos clientes têm a dizer sobre a experiência com nossa plataforma
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <TestimonialCard
                name="Ana Silva"
                role="Head de Operações"
                company="Logística Expressa"
                quote="Reduzimos 40% em rupturas de estoque no primeiro trimestre. O ROI foi praticamente imediato."
                avatar="/api/placeholder/100/100"
                rating={5}
              />
              <TestimonialCard
                name="Carlos Mendes"
                role="CTO"
                company="TechDistribution"
                quote="A integração foi simples e o suporte excepcional. Escalabilidade perfeita para nosso crescimento."
                avatar="/api/placeholder/100/100"
                rating={5}
              />
              <TestimonialCard
                name="Mariana Lima"
                role="Gerente de Supply Chain"
                company="Global Retail Group"
                quote="Os relatórios preditivos mudaram completamente nossa forma de planejar compras. Revolucionário."
                avatar="/api/placeholder/100/100"
                rating={5}
              />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16">
          <div className="container-custom px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-accent-1/10 via-white to-accent-2/10 rounded-3xl p-8 md:p-12 border border-accent-1/20"
            >
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-4xl font-display font-bold mb-6">
                  Pronto para transformar sua operação?
                </h2>
                <p className="text-xl text-gray-700 mb-8">
                  Junte-se a mais de 500 empresas que já automatizaram seus processos com o Wynx.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => router.push("/demo")}
                    className="btn-primary px-8 py-4 text-lg font-semibold"
                  >
                    <Zap className="inline mr-2 w-5 h-5" />
                    Testar 14 Dias Grátis
                  </button>
                  <button
                    onClick={() => router.push("/contato")}
                    className="btn-secondary px-8 py-4 text-lg font-semibold"
                  >
                    <MessageSquare className="inline mr-2 w-5 h-5" />
                    Falar com Especialista
                  </button>
                </div>
                <p className="text-gray-500 text-sm mt-6">
                  ❤️ Sem compromisso, sem cartão de crédito necessário
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
