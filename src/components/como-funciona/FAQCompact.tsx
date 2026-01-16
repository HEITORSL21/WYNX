'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'Quanto tempo leva para implementar o Wynx?',
    answer: 'A implementação básica leva de 2 a 5 dias úteis, dependendo da complexidade da integração. Para empresas com sistemas complexos, pode levar até 2 semanas para configuração completa.',
    category: 'Implementação'
  },
  {
    id: '2',
    question: 'Preciso de conhecimento técnico para usar?',
    answer: 'Não! O Wynx foi projetado para ser intuitivo. Nossa equipe oferece treinamento completo e suporte contínuo. A interface é visual e fácil de usar, mesmo para iniciantes.',
    category: 'Uso'
  },
  {
    id: '3',
    question: 'Quais sistemas o Wynx integra?',
    answer: 'Integramos com os principais ERPs (SAP, TOTVS, Bling), marketplaces (Mercado Livre, Amazon, Shopee), e-commerces (Shopify, VTEX) e sistemas de logística.',
    category: 'Integração'
  },
  {
    id: '4',
    question: 'Há limite de produtos ou movimentações?',
    answer: 'Nossos planos são escaláveis. Oferecemos desde planos para pequenas empresas (até 1.000 SKUs) até grandes varejistas (ilimitado). Consulte nossa página de preços para detalhes.',
    category: 'Planos'
  },
  {
    id: '5',
    question: 'Como funciona o suporte técnico?',
    answer: 'Oferecemos suporte via chat, email e telefone em horário comercial. Para planos empresariais, fornecemos suporte 24/7 com SLA garantido.',
    category: 'Suporte'
  },
  {
    id: '6',
    question: 'Posso testar antes de assinar?',
    answer: 'Sim! Oferecemos teste gratuito de 14 dias com todas as funcionalidades. Não pedimos cartão de crédito e você pode cancelar a qualquer momento.',
    category: 'Teste'
  },
  {
    id: '7',
    question: 'Meus dados estão seguros?',
    answer: 'Sim! Usamos criptografia de ponta a ponta, servidores localizados no Brasil e compliance com LGPD. Realizamos auditorias de segurança regularmente.',
    category: 'Segurança'
  }
];

const FAQCompact: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const categories = Array.from(new Set(faqItems.map(item => item.category)));

  const filteredItems = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  // Fechar accordion ao pressionar Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openId) {
        setOpenId(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [openId]);

  // Foco gerenciado para acessibilidade
  const accordionRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAccordion(id);
    }

    // Navegação por setas
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = Array.from(accordionRefs.current.keys());
      const currentIndex = items.indexOf(id);
      const nextIndex = e.key === 'ArrowDown' 
        ? Math.min(currentIndex + 1, items.length - 1)
        : Math.max(currentIndex - 1, 0);
      
      const nextId = items[nextIndex];
      toggleAccordion(nextId);
      accordionRefs.current.get(nextId)?.focus();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <HelpCircle className="w-8 h-8 text-accent-1" />
        <h3 className="text-2xl font-bold text-gray-900">Perguntas Frequentes</h3>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar dúvidas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-1 outline-none transition-colors duration-300"
          aria-label="Buscar em perguntas frequentes"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSearchTerm('')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
            searchTerm === '' 
              ? 'bg-accent-1 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Todas
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSearchTerm(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
              searchTerm === category
                ? 'bg-accent-1 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <div className="space-y-4" role="region" aria-label="Perguntas frequentes">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 transition-colors duration-300"
            >
              <button
                ref={el => {
                  if (el) {
                    accordionRefs.current.set(item.id, el);
                  } else {
                    accordionRefs.current.delete(item.id);
                  }
                }}
                id={`faq-${item.id}`}
                onClick={() => toggleAccordion(item.id)}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                aria-expanded={openId === item.id}
                aria-controls={`answer-${item.id}`}
                className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-accent-1 focus:ring-inset rounded-xl"
                tabIndex={0}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-1/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-accent-1">
                      {index + 1}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-500 mb-1">
                      {item.category}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {item.question}
                    </h4>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4"
                >
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openId === item.id && (
                  <motion.div
                    id={`answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                      <div className="pl-10">
                        <p className="text-gray-700 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600">Nenhuma dúvida encontrada com "{searchTerm}"</p>
            <button
              onClick={() => setSearchTerm('')}
              className="mt-4 text-accent-1 hover:underline font-medium"
            >
              Limpar busca
            </button>
          </div>
        )}
      </div>

      {/* Additional Help */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Ainda com dúvidas? Nossa equipe pode ajudar.
          </p>
          <a
            href="/contato"
            className="inline-flex items-center gap-2 text-accent-1 hover:text-accent-2 font-semibold"
          >
            Falar com o suporte
            <ChevronDown className="w-4 h-4 rotate-270" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQCompact;
