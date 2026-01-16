'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';
import Link from 'next/link';

interface HowItWorksCTAProps {
  onPrimary: () => void;
  onSecondary?: () => void;
  loading?: boolean;
}

const HowItWorksCTA: React.FC<HowItWorksCTAProps> = ({ 
  onPrimary, 
  onSecondary, 
  loading = false 
}) => {
  const benefits = [
    'Setup em menos de 24h',
    'Suporte especializado',
    'Sem contrato de fidelidade',
    'Cancelamento a qualquer momento'
  ];

  return (
    <div className="relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent-1/5 to-accent-2/5 rounded-3xl" />
      
      <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-gradient">Pronto para transformar</span>
                <br />
                <span className="text-gray-900">sua operação?</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Junte-se a mais de 500 empresas que já automatizaram seu estoque com o Wynx.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Left Column - Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Implementação rápida</h4>
                  <p className="text-gray-600">Comece a usar em horas, não semanas</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Segurança garantida</h4>
                  <p className="text-gray-600">Seus dados protegidos com criptografia</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Resultados mensuráveis</h4>
                  <p className="text-gray-600">Aumente a precisão em até 99%</p>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-200">
                <h5 className="font-semibold text-gray-900">O que você ganha:</h5>
                <ul className="space-y-2">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Column - CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-1/10 rounded-full text-accent-1 text-sm font-medium mb-4">
                    <Zap className="w-4 h-4" />
                    Oferta especial
                  </div>
                  <div className="text-5xl font-bold text-gray-900 mb-2">
                    14 dias
                  </div>
                  <div className="text-gray-600 font-medium">grátis para testar</div>
                  <div className="text-sm text-gray-500 mt-2">
                    Sem compromisso • Sem cartão de crédito
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={onPrimary}
                    disabled={loading}
                    className="w-full btn-primary py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processando...
                      </>
                    ) : (
                      <>
                        Começar teste gratuito
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  {onSecondary && (
                    <button
                      onClick={onSecondary}
                      className="w-full btn-secondary py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-accent-1 transition-colors duration-300 flex items-center justify-center gap-3"
                    >
                      Falar com especialista
                    </button>
                  )}

                  <Link
                    href="/planos"
                    className="w-full text-center text-gray-600 hover:text-gray-900 font-medium py-3 rounded-xl border-2 border-transparent hover:border-gray-200 transition-all duration-300 block"
                  >
                    Ver todos os planos
                  </Link>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="text-center space-y-3">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold">4.9/5</span> baseado em 387 avaliações
                </div>
                <div className="flex items-center justify-center gap-6 text-gray-500">
                  <div className="text-xs">✓ LGPD Compliant</div>
                  <div className="text-xs">✓ Certificado SSL</div>
                  <div className="text-xs">✓ Backup Diário</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 pt-8 border-t border-gray-200 text-center"
          >
            <p className="text-sm text-gray-600">
              Precisa de ajuda para decidir?{' '}
              <Link href="/contato" className="text-accent-1 hover:underline font-medium">
                Agende uma demo personalizada
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksCTA;
