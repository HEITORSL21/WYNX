'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Zap, 
  BarChart3, 
  TrendingUp, 
  Play,
  ChevronRight,
  CheckCircle,
  Clock,
  Users,
  Shield,
  Cloud,
  Cpu,
  Smartphone,
  Database,
  Settings,
  ArrowRight
} from 'lucide-react';
import ProcessStep from '@/components/como-funciona/ProcessStep';
import Timeline from '@/components/como-funciona/Timeline';
import VideoEmbed from '@/components/como-funciona/VideoEmbed';
import FAQCompact from '@/components/como-funciona/FAQCompact';
import HowItWorksCTA from '@/components/como-funciona/HowItWorksCTA';

export type Step = {
  id: string;
  title: string;
  description: string;
  details: string;
  icon: React.ReactNode;
  duration: string;
  features: string[];
  color: 'blue' | 'purple' | 'green' | 'orange';
};

const steps: Step[] = [
  {
    id: '1',
    title: 'Integração Inteligente',
    description: 'Conecte seus sistemas em minutos',
    details: 'O Wynx se conecta automaticamente com seu ERP, WMS, e-commerce e marketplaces. Usamos APIs seguras e conexões pré-configuradas para reduzir o tempo de implementação de semanas para horas.',
    icon: <Cloud className="w-8 h-8" />,
    duration: '2-4 horas',
    features: [
      'Conexão com SAP, TOTVS, Bling',
      'Integração Mercado Livre, Shopee',
      'Sincronização em tempo real',
      'Mapeamento automático de campos'
    ],
    color: 'blue'
  },
  {
    id: '2',
    title: 'Mapeamento Automático',
    description: 'Organize seu catálogo com IA',
    details: 'Nossa IA classifica e organiza seus produtos automaticamente, criando categorias inteligentes, identificando sazonalidade e sugerindo nomenclaturas padronizadas.',
    icon: <Database className="w-8 h-8" />,
    duration: '24-48 horas',
    features: [
      'Classificação automática por IA',
      'Detecção de sazonalidade',
      'Normalização de nomes',
      'Categorização inteligente'
    ],
    color: 'purple'
  },
  {
    id: '3',
    title: 'Automação de Regras',
    description: 'Configure alertas e ações automáticas',
    details: 'Defina regras personalizadas para seu negócio: alertas de estoque baixo, pedidos automáticos de reposição, ajustes de preço e muito mais. O sistema aprende com seus padrões.',
    icon: <Settings className="w-8 h-8" />,
    duration: 'Configuração contínua',
    features: [
      'Alertas de estoque crítico',
      'Pedidos automáticos',
      'Ajustes de preço dinâmico',
      'Regras personalizadas'
    ],
    color: 'green'
  },
  {
    id: '4',
    title: 'Monitoramento Inteligente',
    description: 'Controle total em dashboards',
    details: 'Acompanhe todos os KPIs em tempo real com dashboards personalizáveis. Receba insights preditivos e tome decisões baseadas em dados com nossa análise avançada.',
    icon: <BarChart3 className="w-8 h-8" />,
    duration: 'Monitoramento 24/7',
    features: [
      'Dashboards em tempo real',
      'Alertas proativos',
      'Relatórios automáticos',
      'Análise preditiva'
    ],
    color: 'orange'
  }
];

const microKPIs = [
  { value: '36%', label: 'Redução de rupturas', icon: <Shield className="w-5 h-5" /> },
  { value: '58%', label: 'Melhora na precisão', icon: <CheckCircle className="w-5 h-5" /> },
  { value: '24h', label: 'Tempo de implementação', icon: <Clock className="w-5 h-5" /> },
  { value: '99.8%', label: 'Disponibilidade', icon: <TrendingUp className="w-5 h-5" /> }
];

export default function ComoFuncionaClient() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [activeStep, setActiveStep] = useState<string>('1');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isTrialLoading, setIsTrialLoading] = useState(false);

  // Efeito parallax suave
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const sendAnalyticsEvent = async (event: string, metadata?: Record<string, any>) => {
    try {
      await fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event,
          page: 'como-funciona',
          timestamp: new Date().toISOString(),
          ...metadata
        }),
      });
    } catch (error) {
      console.warn('Analytics error:', error);
    }
  };

  const handleStartTrial = async () => {
    setIsTrialLoading(true);
    await sendAnalyticsEvent('start_trial_from_how_it_works', { cta: 'hero' });
    
    // Simulação de loading
    setTimeout(() => {
      router.push('/trial');
    }, 500);
  };

  const handleContactSales = async () => {
    await sendAnalyticsEvent('contact_sales_from_how_it_works');
    router.push('/contato?source=como-funciona');
  };

  const handleStepChange = async (stepId: string) => {
    setActiveStep(stepId);
    await sendAnalyticsEvent('step_selected', { stepId });
  };

  const handleVideoPlay = async () => {
    setIsVideoPlaying(true);
    await sendAnalyticsEvent('video_played');
  };

  // Efeito de rolagem automática para passo ativo
  useEffect(() => {
    const element = document.getElementById(`step-${activeStep}`);
    if (element && containerRef.current) {
      const container = containerRef.current;
      const elementTop = element.offsetTop;
      const containerHeight = container.clientHeight;
      
      container.scrollTo({
        top: elementTop - containerHeight / 3,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }
  }, [activeStep, prefersReducedMotion]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-accent-1/10 via-accent-2/5 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-1/10 rounded-full text-accent-1 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Transforme sua operação em 4 passos
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="text-gradient">Como o Wynx</span>
                <br />
                <span className="text-gray-900">funciona na prática</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Uma jornada simples e poderosa para automatizar seu estoque, 
                reduzir custos e aumentar a precisão com tecnologia inteligente.
              </p>
            </motion.div>

            {/* Micro-KPIs */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {microKPIs.map((kpi, index) => (
                <motion.div
                  key={kpi.label}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="text-accent-1">
                      {kpi.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{kpi.value}</div>
                  </div>
                  <div className="text-sm text-gray-600 font-medium">{kpi.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button
                onClick={handleStartTrial}
                disabled={isTrialLoading}
                className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isTrialLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    Testar grátis por 14 dias
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
              
              <button
                onClick={handleContactSales}
                className="btn-secondary px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-accent-1 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Users className="w-5 h-5" />
                Falar com vendas
              </button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div 
              className="mt-20 flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <div className="text-sm text-gray-500 mb-2">Descubra o passo a passo</div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
              >
                <div className="w-1 h-3 bg-gray-400 rounded-full mt-2" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Quatro passos</span>
              <span className="text-gray-900"> para transformação total</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Da integração aos insights, cada etapa é projetada para simplificar 
              e otimizar sua operação de estoque.
            </p>
          </div>

          {/* Desktop - Horizontal Layout */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <ProcessStep
                key={step.id}
                step={step}
                active={activeStep === step.id}
                onClick={() => handleStepChange(step.id)}
                index={index}
                totalSteps={steps.length}
              />
            ))}
          </div>

          {/* Mobile - Vertical Layout */}
          <div className="lg:hidden space-y-6">
            {steps.map((step, index) => (
              <ProcessStep
                key={step.id}
                step={step}
                active={activeStep === step.id}
                onClick={() => handleStepChange(step.id)}
                index={index}
                totalSteps={steps.length}
                variant="mobile"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline + Video Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Timeline */}
            <div>
              <div className="sticky top-24">
                <h3 className="text-3xl font-bold mb-8 text-gray-900">
                  Sua jornada de <span className="text-gradient">transformação</span>
                </h3>
                <Timeline
                  steps={steps}
                  activeStep={activeStep}
                  onChangeStep={handleStepChange}
                />
              </div>
            </div>

            {/* Video + Step Details */}
            <div>
              <AnimatePresence mode="wait">
                {steps.map((step) => (
                  activeStep === step.id && (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      id={`step-${step.id}`}
                      className="space-y-8"
                    >
                      {/* Step Details */}
                      <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                        <div className="flex items-center gap-4 mb-6">
                          <div className={`p-3 rounded-xl ${
                            step.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                            step.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                            step.color === 'green' ? 'bg-green-100 text-green-600' :
                            'bg-orange-100 text-orange-600'
                          }`}>
                            {step.icon}
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Passo {step.id}</div>
                            <h4 className="text-2xl font-bold text-gray-900">{step.title}</h4>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-6">{step.details}</p>
                        
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="w-5 h-5" />
                            <span className="font-medium">Tempo estimado:</span>
                            <span>{step.duration}</span>
                          </div>
                          
                          <div>
                            <h5 className="font-semibold text-gray-900 mb-3">O que você ganha:</h5>
                            <ul className="space-y-2">
                              {step.features.map((feature, index) => (
                                <li key={index} className="flex items-center gap-3 text-gray-700">
                                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Video Embed */}
                      <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                        <h4 className="text-xl font-bold text-gray-900 mb-4">
                          Veja na prática
                        </h4>
                        <VideoEmbed
                          title={`Demo: ${step.title}`}
                          onPlay={handleVideoPlay}
                          isPlaying={isVideoPlaying}
                        />
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Dúvidas <span className="text-gradient">frequentes</span>
              </h2>
              <p className="text-xl text-gray-600">
                Respostas rápidas para suas perguntas sobre o funcionamento do Wynx
              </p>
            </div>
            <FAQCompact />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent-1/5 to-accent-2/5">
        <div className="container-custom">
          <HowItWorksCTA
            onPrimary={handleStartTrial}
            onSecondary={handleContactSales}
            loading={isTrialLoading}
          />
        </div>
      </section>
    </div>
  );
}
