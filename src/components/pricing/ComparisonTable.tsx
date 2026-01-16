"use client";

import React from "react";
import { CheckCircle, XCircle, Minus } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
}

interface ComparisonTableProps {
  plans: Plan[];
  billing: "monthly" | "annual";
}

const features = [
  {
    category: "Plataforma",
    items: [
      { name: "Dashboard principal", starter: true, business: true, enterprise: true },
      { name: "Dashboard personalizado", starter: false, business: true, enterprise: true },
      { name: "KPIs em tempo real", starter: true, business: true, enterprise: true },
      { name: "KPIs preditivos", starter: false, business: true, enterprise: true },
      { name: "Exportação de dados", starter: "CSV", business: "CSV, JSON, Excel", enterprise: "Todos formatos" },
    ]
  },
  {
    category: "Usuários & Acesso",
    items: [
      { name: "Usuários incluídos", starter: "1", business: "10", enterprise: "Ilimitados" },
      { name: "Controle de acesso", starter: "Básico", business: "Avançado", enterprise: "Granular" },
      { name: "SSO (Single Sign-On)", starter: false, business: true, enterprise: true },
      { name: "MFA (Autenticação 2 fatores)", starter: false, business: true, enterprise: true },
    ]
  },
  {
    category: "Suporte",
    items: [
      { name: "Suporte por email", starter: true, business: true, enterprise: true },
      { name: "Suporte por chat", starter: false, business: true, enterprise: true },
      { name: "Suporte por telefone", starter: false, business: "12/5", enterprise: "24/7" },
      { name: "Gerente de conta dedicado", starter: false, business: false, enterprise: true },
      { name: "Tempo de resposta SLA", starter: "48h", business: "4h", enterprise: "30min" },
    ]
  },
  {
    category: "Segurança & Conformidade",
    items: [
      { name: "Criptografia AES-256", starter: true, business: true, enterprise: true },
      { name: "Backup automático", starter: "Mensal", business: "Semanal", enterprise: "Diário" },
      { name: "Auditorias de segurança", starter: "Trimestral", business: "Mensal", enterprise: "Semanal" },
      { name: "Certificação SOC 2", starter: false, business: false, enterprise: true },
      { name: "Conformidade LGPD", starter: true, business: true, enterprise: true },
    ]
  },
  {
    category: "Integrações",
    items: [
      { name: "APIs RESTful", starter: "Leitura", business: "Completa", enterprise: "Completa" },
      { name: "Webhooks", starter: false, business: true, enterprise: true },
      { name: "ERP (SAP, TOTVS)", starter: false, business: true, enterprise: true },
      { name: "Marketplaces", starter: "Mercado Livre", business: "Todos principais", enterprise: "Todos + custom" },
      { name: "Integração personalizada", starter: false, business: false, enterprise: true },
    ]
  }
];

export default function ComparisonTable({ plans, billing }: ComparisonTableProps) {
  const getPlanPrice = (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return "—";
    
    // Preço formatado baseado no billing
    const price = billing === "monthly" 
      ? plan.priceMonthly 
      : plan.priceAnnual;
    
    return `R$ ${price}${billing === "monthly" ? '/mês' : '/ano'}`;
  };

  const renderFeatureValue = (value: any, planId: string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
      ) : (
        <XCircle className="w-6 h-6 text-gray-300 mx-auto" />
      );
    }
    
    if (typeof value === 'string' && value.includes('R$')) {
      return <span className="font-semibold">{value}</span>;
    }
    
    return <span className="text-gray-700">{value}</span>;
  };

  return (
    <div className="overflow-hidden rounded-3xl shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full bg-white">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-8 px-6 text-left bg-gray-50">
                <div className="text-2xl font-display font-bold">Compare recursos</div>
                <p className="text-gray-600 mt-2">Todos os detalhes lado a lado</p>
              </th>
              {plans.map((plan) => (
                <th key={plan.id} className="py-8 px-6 text-center bg-gray-50">
                  <div className="font-display font-bold text-2xl mb-2">{plan.name}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {getPlanPrice(plan.id)}
                  </div>
                  <button className="btn-primary px-6 py-2 text-sm">
                    {plan.id === "enterprise" ? "Falar com Vendas" : "Assinar"}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody>
            {features.map((category, catIndex) => (
              <React.Fragment key={catIndex}>
                {/* Category Header */}
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <td colSpan={4} className="py-4 px-6">
                    <div className="font-display font-bold text-lg text-gray-900">
                      {category.category}
                    </div>
                  </td>
                </tr>
                
                {/* Features */}
                {category.items.map((item, itemIndex) => (
                  <tr 
                    key={itemIndex} 
                    className={itemIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="py-4 px-6 font-medium text-gray-900 border-r border-gray-200">
                      {item.name}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {renderFeatureValue(item.starter, "starter")}
                    </td>
                    <td className="py-4 px-6 text-center border-x border-gray-200">
                      {renderFeatureValue(item.business, "business")}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {renderFeatureValue(item.enterprise, "enterprise")}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
          
          <tfoot>
            <tr className="border-t border-gray-200">
              <td className="py-8 px-6">
                <div className="font-display font-bold text-lg">Comece agora</div>
                <p className="text-gray-600">Sem compromisso, teste grátis</p>
              </td>
              {plans.map((plan) => (
                <td key={plan.id} className="py-8 px-6 text-center">
                  <button className="w-full py-3 rounded-lg font-semibold transition-all bg-gradient-to-r from-gray-900 to-black text-white hover:shadow-lg">
                    {plan.id === "enterprise" ? "Falar com Vendas" : "Assinar Agora"}
                  </button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
