"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, CreditCard, RefreshCw, Headphones, FileText } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
  icon: React.ReactNode;
}

const faqItems: FAQItem[] = [
  {
    question: "Posso mudar de plano a qualquer momento?",
    answer: "Sim, você pode atualizar ou fazer downgrade do seu plano a qualquer momento. A alteração será efetivada no próximo ciclo de faturamento, com ajuste proporcional de valor. Para downgrades, as funcionalidades extras permanecem ativas até o final do período atual.",
    category: "Planos & Contratos",
    icon: <RefreshCw className="w-5 h-5" />
  },
  {
    question: "Existe período de teste gratuito?",
    answer: "Sim! Oferecemos 14 dias gratuitos para todos os planos pagos, sem necessidade de cartão de crédito. Durante este período, você tem acesso completo a todas as funcionalidades do plano escolhido. Para o plano Starter, a versão gratuita é limitada a 100 SKUs.",
    category: "Planos & Contratos",
    icon: <CreditCard className="w-5 h-5" />
  },
  {
    question: "Quais métodos de pagamento são aceitos?",
    answer: "Aceitamos cartões de crédito (Visa, Mastercard, American Express, Elo), PIX, boleto bancário e transferência TED. Para planos Enterprise, também oferecemos fatura por invoice (boleto corporativo) com condições especiais de pagamento.",
    category: "Pagamento",
    icon: <CreditCard className="w-5 h-5" />
  },
  {
    question: "O que acontece se eu ultrapassar os limites do meu plano?",
    answer: "Notificamos você com antecedência quando estiver se aproximando dos limites. Para SKUs, oferecemos a opção de upgrade automático ou podemos discutir um plano customizado. Usuários extras podem ser adicionados por R$ 49/mês cada. Nenhuma funcionalidade é desativada sem aviso prévio.",
    category: "Uso & Limites",
    icon: <Headphones className="w-5 h-5" />
  },
  {
    question: "Posso cancelar a qualquer momento?",
    answer: "Sim, todos os planos (exceto Enterprise) podem ser cancelados a qualquer momento sem multa. O acesso permanece ativo até o final do período já pago. Após o cancelamento, oferecemos 30 dias para exportar seus dados gratuitamente.",
    category: "Planos & Contratos",
    icon: <RefreshCw className="w-5 h-5" />
  },
  {
    question: "Como funciona o suporte técnico?",
    answer: "Starter: Suporte por email com resposta em até 48h úteis. Business: Suporte prioritário por email e chat (12/5) com resposta em até 4h. Enterprise: Suporte dedicado 24/7 por email, chat e telefone, com gerente de conta e SLA de 30 minutos para críticos.",
    category: "Suporte",
    icon: <Headphones className="w-5 h-5" />
  },
  {
    question: "Meus dados estão seguros?",
    answer: "Sim! Utilizamos criptografia AES-256 em repouso e TLS 1.3 em trânsito. Todos os dados são armazenados em data centers AWS com certificação SOC 2 Tipo II no Brasil. Realizamos backups automáticos diários e auditorias de segurança semanais. Conformidade completa com LGPD.",
    category: "Segurança",
    icon: <FileText className="w-5 h-5" />
  },
  {
    question: "Preciso assinar contrato?",
    answer: "Plans Starter e Business são baseados em termos de serviço online (assinatura digital). Para o plano Enterprise, oferecemos contratos personalizados com SLA, garantias de desempenho e condições comerciais negociáveis. Todos incluem cláusulas de proteção de dados e confidencialidade.",
    category: "Planos & Contratos",
    icon: <FileText className="w-5 h-5" />
  }
];

const categories = [
  { id: "all", name: "Todas", icon: <HelpCircle className="w-4 h-4" /> },
  { id: "planos", name: "Planos & Contratos", icon: <RefreshCw className="w-4 h-4" /> },
  { id: "pagamento", name: "Pagamento", icon: <CreditCard className="w-4 h-4" /> },
  { id: "suporte", name: "Suporte", icon: <Headphones className="w-4 h-4" /> },
  { id: "segurança", name: "Segurança", icon: <FileText className="w-4 h-4" /> }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredItems = selectedCategory === "all" 
    ? faqItems 
    : faqItems.filter(item => 
        item.category.toLowerCase().includes(selectedCategory.toLowerCase())
      );

  return (
    <div>
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 transition-all ${
              selectedCategory === category.id
                ? "bg-gradient-to-r from-accent-1 to-accent-2 text-black"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {category.icon}
            {category.name}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <div className="space-y-4">
        {filteredItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <button
              onClick={() => toggleItem(index)}
              className="flex w-full items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              aria-expanded={openIndex === index}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-pink-100 to-purple-100 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.question}</h3>
                  <div className="inline-flex items-center gap-2 mt-2">
                    <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6">
                    <div className="pl-14 border-t border-gray-200 pt-6">
                      <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Still have questions */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-8">
          <h3 className="text-2xl font-display font-bold mb-4">
            Ainda com dúvidas?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Nossa equipe está pronta para responder todas as suas perguntas e ajudar 
            você a escolher o plano ideal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.href = "mailto:vendas@wynx.com"}
              className="btn-primary px-8 py-3"
            >
              Enviar Email
            </button>
            <button
              onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
              className="btn-secondary px-8 py-3"
            >
              Falar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
