"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  CheckCircle, Star, Zap, Shield, Users, 
  BarChart3, Clock, TrendingUp, ChevronRight, Sparkles 
} from "lucide-react";

interface PricingCardProps {
  plan: {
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
  billing: "monthly" | "annual";
  onCTA: () => void;
  loading?: boolean;
  calculateSavings: (plan: any) => number;
}

export default function PricingCard({ 
  plan, 
  billing, 
  onCTA, 
  loading,
  calculateSavings 
}: PricingCardProps) {
  const router = useRouter();
  
  const price = billing === "monthly" ? plan.priceMonthly : plan.priceAnnual;
  const monthlyEquivalent = billing === "annual" 
    ? Math.round(plan.priceAnnual / 12) 
    : plan.priceMonthly;
  
  const savings = billing === "annual" ? calculateSavings(plan) : 0;

  // Função para redirecionar planos gratuitos para /trial
  const handlePlanSelection = () => {
    if (plan.id === "starter" || plan.id === "business") {
      // Planos gratuitos redirecionam para a página de trial
      router.push(`/trial?plan=${plan.id}&billing=${billing}`);
    } else {
      // Plano Enterprise usa o fluxo de checkout existente
      onCTA();
    }
  };

  // Determinar se é um plano gratuito
  const isFreeTrialPlan = plan.id === "starter" || plan.id === "business";

  // Texto personalizado para o CTA baseado no tipo de plano
  const getCtaText = () => {
    if (loading) return "Processando...";
    if (isFreeTrialPlan) return plan.ctaText;
    return plan.ctaText;
  };

  return (
    <div className={`relative h-full ${plan.popular ? 'scale-105 z-10' : ''}`}>
      {plan.popular && (
        <div className="absolute -inset-1 bg-gradient-to-r from-accent-1 to-accent-2 rounded-3xl blur opacity-20"></div>
      )}
      
      <div className={`relative h-full bg-white rounded-3xl overflow-hidden ${
        plan.popular 
          ? 'border-2 border-accent-1 shadow-2xl' 
          : 'border border-gray-200 shadow-xl'
      }`}>
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-display font-bold text-gray-900">
                {plan.name}
              </h3>
              <p className="text-gray-600 mt-1">{plan.tagline}</p>
            </div>
            {plan.popular && (
              <div className="bg-gradient-to-r from-accent-1 to-accent-2 text-black text-xs font-bold px-3 py-1 rounded-full">
                <Star className="inline w-3 h-3 mr-1" />
                POPULAR
              </div>
            )}
            {plan.enterprise && (
              <div className="bg-gradient-to-r from-gray-900 to-black text-white text-xs font-bold px-3 py-1 rounded-full">
                ENTERPRISE
              </div>
            )}
          </div>

          {/* Price */}
          <div className="mb-4">
            <div className="flex items-baseline">
              <span className="text-4xl md:text-5xl font-bold text-gray-900">
                R$ {price}
              </span>
              <span className="text-gray-500 ml-2">
                {billing === "monthly" ? '/mês' : '/mês*'}
              </span>
            </div>
            
            {billing === "annual" && (
              <div className="mt-2 space-y-1">
                <div className="text-gray-600 text-sm">
                  <span className="line-through">R$ {plan.priceMonthly}/mês</span>
                  <span className="ml-2 text-green-600 font-semibold">
                    Economize R$ {savings}/ano
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  *Faturado anualmente, equivalente a R$ {monthlyEquivalent}/mês
                </div>
              </div>
            )}
          </div>

          {/* Highlighted Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {plan.highlightedFeatures.map((feature, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
              >
                {feature.icon}
                {feature.text}
              </div>
            ))}
          </div>
        </div>

        {/* Features List */}
        <div className="p-6">
          <ul className="space-y-3">
            {plan.features.map((feature, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="p-6 pt-0">
          <button
            onClick={handlePlanSelection}
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all relative overflow-hidden group ${
              plan.ctaVariant === "primary"
                ? "btn-primary"
                : plan.ctaVariant === "secondary"
                ? "btn-secondary"
                : "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Processando...
              </div>
            ) : (
              <>
                {getCtaText()}
                <ChevronRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
          
          <p className="text-center text-gray-500 text-sm mt-4">
            {plan.id === "starter" && (
              <span className="flex items-center justify-center gap-1">
                <Zap className="w-4 h-4 text-accent-1" />
                Teste grátis por 14 dias • Sem cartão
              </span>
            )}
            {plan.id === "business" && (
              <span className="flex items-center justify-center gap-1">
                <Sparkles className="w-4 h-4 text-accent-1" />
                14 dias grátis • Cancelamento a qualquer momento
              </span>
            )}
            {plan.id === "enterprise" && (
              <span className="flex items-center justify-center gap-1">
                <Shield className="w-4 h-4 text-accent-1" />
                Contrato personalizado • Suporte dedicado
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
