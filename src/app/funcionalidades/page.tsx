// src/app/funcionalidades/page.tsx
"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, BarChart3, Shield, Users, Cloud, Clock, 
  TrendingUp, Globe, Search, Filter, X, ChevronRight,
  PlayCircle, CheckCircle2, ArrowRight, Sparkles,
  FileText, Cpu, Bell, Database, LineChart, Settings
} from "lucide-react";
import FeatureGrid from "@/components/features/FeatureGrid";
import FeatureFilter from "@/components/features/FeatureFilter";
import FeatureDetailModal from "@/components/features/FeatureDetailModal";
import { Feature } from "@/types/feature";
import Link from "next/link";


const MOCK_FEATURES: Feature[] = [
  {
    id: "dashboard-inteligente",
    title: "Dashboard Inteligente",
    short: "Painel completo com KPIs em tempo real e visualização de dados avançada",
    long: "Nosso dashboard centraliza todas as informações importantes da sua operação em um único lugar. Com gráficos interativos, métricas em tempo real e alertas personalizados, você tem visibilidade total do seu negócio. Monitore tendências, identifique oportunidades e tome decisões baseadas em dados.",
    icon: "BarChart3",
    tags: ["Dashboard", "Analytics", "Relatórios", "KPIs"],
    screenshot: "/screenshots/dashboard.png",
    benefits: [
      "Visão 360° da operação em tempo real",
      "Alertas automáticos para anomalias",
      "Customização completa de widgets",
      "Exportação de dados em múltiplos formatos",
      "Integração com BI tools"
    ],
    useCases: [
      "Monitoramento diário de performance",
      "Análise comparativa entre períodos",
      "Identificação de gargalos operacionais",
      "Preparação de reuniões de resultados"
    ]
  },
  {
    id: "auditorias-automaticas",
    title: "Auditorias Automáticas",
    short: "Sistema de auditoria contínua com detecção de anomalias em tempo real",
    long: "Automatize processos de auditoria com nossa tecnologia de ponta. Realize verificações contínuas de estoque, processos e conformidade, recebendo alertas imediatos para qualquer discrepância. Reduza erros humanos em até 95% e garanta a precisão dos seus dados.",
    icon: "Shield",
    tags: ["Auditoria", "Automação", "Conformidade", "Segurança"],
    screenshot: "/screenshots/auditorias.png",
    benefits: [
      "Redução de 95% em erros humanos",
      "Alertas em tempo real para discrepâncias",
      "Relatórios de conformidade automáticos",
      "Histórico completo de auditorias",
      "Integração com sistemas legados"
    ],
    useCases: [
      "Auditoria de estoque cíclica",
      "Verificação de processos de qualidade",
      "Conformidade regulatória",
      "Prevenção de perdas e fraudes"
    ]
  },
  {
    id: "gestao-equipe",
    title: "Gestão de Equipe",
    short: "Otimize a alocação e performance da sua equipe com ferramentas avançadas",
    long: "Gerencie sua equipe de forma eficiente com atribuição de tarefas, monitoramento de performance e comunicação integrada. Acompanhe métricas individuais e de equipe, identifique oportunidades de melhoria e incentive a colaboração.",
    icon: "Users",
    tags: ["Equipe", "Produtividade", "Gestão", "Colaboração"],
    screenshot: "/screenshots/equipe.png",
    benefits: [
      "Aumento de 30% na produtividade",
      "Redução de 40% em retrabalho",
      "Comunicação integrada e centralizada",
      "Métricas de performance individual",
      "Planejamento de escalas automático"
    ],
    useCases: [
      "Distribuição de tarefas diárias",
      "Monitoramento de performance",
      "Treinamento e capacitação",
      "Planejamento de escalas"
    ]
  },
  {
    id: "integracoes-apis",
    title: "Integrações & APIs",
    short: "Conecte o Wynx com todos os seus sistemas existentes via APIs robustas",
    long: "Nossa plataforma oferece integração nativa com os principais sistemas do mercado: ERPs, WMS, CRMs e muito mais. Com APIs RESTful documentadas e webhooks, você sincroniza dados automaticamente, eliminando retrabalho e garantindo consistência.",
    icon: "Cloud",
    tags: ["Integração", "API", "ERP", "Automação"],
    screenshot: "/screenshots/integracoes.png",
    benefits: [
      "Integração com 50+ sistemas",
      "APIs RESTful documentadas",
      "Sincronização em tempo real",
      "Suporte a webhooks",
      "Transformação de dados customizada"
    ],
    useCases: [
      "Sincronização com ERP SAP/TOTVS",
      "Integração com marketplaces",
      "Conector com sistemas de pagamento",
      "Automação de fluxos de trabalho"
    ]
  },
  {
    id: "relatorios-avancados",
    title: "Relatórios Avançados",
    short: "Geração automática de relatórios com análise preditiva e exportação flexível",
    long: "Crie relatórios personalizados com os dados mais relevantes para sua operação. Nossa ferramenta de relatórios inclui análise preditiva, comparativos históricos e visualizações interativas. Exporte para qualquer formato e agende entregas automáticas.",
    icon: "TrendingUp",
    tags: ["Relatórios", "Analytics", "Exportação", "BI"],
    screenshot: "/screenshots/relatorios.png",
    benefits: [
      "Análise preditiva integrada",
      "Exportação em 10+ formatos",
      "Agendamento automático",
      "Dashboards executivos",
      "Comparativo histórico"
    ],
    useCases: [
      "Relatórios mensais de performance",
      "Análise de tendências de mercado",
      "Preparação para auditorias",
      "Compartilhamento com stakeholders"
    ]
  },
  {
    id: "previsao-demanda",
    title: "Previsão de Demanda",
    short: "Machine learning para previsões precisas de demanda e otimização de estoque",
    long: "Utilize algoritmos de machine learning avançados para prever demandas futuras com precisão. Analise dados históricos, tendências de mercado, sazonalidade e fatores externos para otimizar seus estoques e evitar rupturas ou excessos.",
    icon: "Cpu",
    tags: ["Machine Learning", "Previsão", "Estoque", "IA"],
    screenshot: "/screenshots/previsoes.png",
    benefits: [
      "Redução de 60% em rupturas",
      "Otimização de 40% em estoque",
      "Previsão com 95% de precisão",
      "Análise de sazonalidade",
      "Alertas de tendências"
    ],
    useCases: [
      "Planejamento de compras",
      "Gestão de estoque sazonal",
      "Prevenção de rupturas",
      "Otimização de espaço"
    ]
  },
  {
    id: "app-mobile",
    title: "App Móvel",
    short: "Acesse todas as funcionalidades do Wynx de qualquer lugar pelo celular",
    long: "Nosso aplicativo móvel oferece experiência completa para iOS e Android. Realize auditorias, verifique relatórios, receba notificações e tome decisões de qualquer lugar. Sincronização em tempo real garante que todos os dados estejam sempre atualizados.",
    icon: "Globe",
    tags: ["Mobile", "Aplicativo", "Acesso Remoto", "Offline"],
    screenshot: "/screenshots/mobile.png",
    benefits: [
      "Funcionalidade offline",
      "Sincronização em tempo real",
      "Notificações push personalizadas",
      "Biometria e autenticação segura",
      "Interface otimizada para mobile"
    ],
    useCases: [
      "Auditoria em campo",
      "Aprovações remotas",
      "Monitoramento em tempo real",
      "Comunicação com equipe"
    ]
  },
  {
    id: "alertas-inteligentes",
    title: "Alertas Inteligentes",
    short: "Sistema de notificações proativas baseado em regras customizáveis",
    long: "Configure alertas personalizados para eventos críticos da sua operação. Receba notificações por email, SMS ou push quando métricas saírem do esperado, processos falharem ou oportunidades surgirem. Mantenha o controle total com regras flexíveis.",
    icon: "Bell",
    tags: ["Alertas", "Notificações", "Monitoramento", "Automação"],
    screenshot: "/screenshots/alertas.png",
    benefits: [
      "Redução de 70% em tempo de resposta",
      "Configuração de regras flexíveis",
      "Múltiplos canais de notificação",
      "Escalonamento automático",
      "Histórico de alertas"
    ],
    useCases: [
      "Monitoramento de KPIs críticos",
      "Alertas de segurança",
      "Notificações de oportunidade",
      "Comunicação de incidentes"
    ]
  },
  {
    id: "gestao-documentos",
    title: "Gestão de Documentos",
    short: "Centralize e automatize a gestão de documentos da sua operação",
    long: "Armazene, organize e compartilhe documentos de forma segura e organizada. Digitalize processos manuais, automatize fluxos de aprovação e garanta conformidade com versionamento automático e controle de acesso granular.",
    icon: "FileText",
    tags: ["Documentos", "Compliance", "Digitalização", "Workflow"],
    screenshot: "/screenshots/documentos.png",
    benefits: [
      "Redução de 80% em papel",
      "Processos 100% digitais",
      "Controle de versão automático",
      "Busca inteligente em documentos",
      "Integração com assinatura digital"
    ],
    useCases: [
      "Gestão de manuais de procedimento",
      "Controle de documentos regulatórios",
      "Digitalização de processos",
      "Arquivo de registros históricos"
    ]
  },
  {
    id: "workflow-automation",
    title: "Automação de Workflows",
    short: "Automatize processos repetitivos com nossa ferramenta de workflow visual",
    long: "Crie fluxos de trabalho complexos sem necessidade de código usando nossa interface visual. Automatize processos como aprovações, notificações, integrações e muito mais. Reduza erros humanos e aumente a eficiência operacional.",
    icon: "Settings",
    tags: ["Automação", "Workflow", "Processos", "Produtividade"],
    screenshot: "/screenshots/workflow.png",
    benefits: [
      "Redução de 90% em processos manuais",
      "Interface visual sem código",
      "Integração com sistemas externos",
      "Monitoramento em tempo real",
      "Analytics de performance"
    ],
    useCases: [
      "Fluxos de aprovação",
      "Processos de onboarding",
      "Automação de relatórios",
      "Integração entre sistemas"
    ]
  },
  {
    id: "analytics-avancados",
    title: "Analytics Avançados",
    short: "Ferramentas avançadas de análise de dados com machine learning",
    long: "Vá além dos dashboards básicos com nossa suíte completa de analytics. Utilize machine learning para identificar padrões ocultos, realizar análises preditivas e gerar insights acionáveis que impulsionam seu negócio.",
    icon: "LineChart",
    tags: ["Analytics", "Machine Learning", "BI", "Data Science"],
    screenshot: "/screenshots/analytics.png",
    benefits: [
      "Análise preditiva integrada",
      "Detecção de anomalias",
      "Clustering automático",
      "Recomendações personalizadas",
      "Exportação para ferramentas BI"
    ],
    useCases: [
      "Identificação de oportunidades",
      "Análise de churn",
      "Segmentação de clientes",
      "Otimização de preços"
    ]
  },
  {
    id: "backup-seguro",
    title: "Backup & Recuperação",
    short: "Sistema de backup automático com recuperação instantânea de dados",
    long: "Proteja seus dados com nosso sistema robusto de backup e recuperação. Backups automáticos, criptografia de ponta a ponta e recuperação instantânea garantem que seus dados estejam sempre seguros e disponíveis.",
    icon: "Database",
    tags: ["Backup", "Segurança", "Recuperação", "Conformidade"],
    screenshot: "/screenshots/backup.png",
    benefits: [
      "Backup automático diário",
      "Recuperação em menos de 1 hora",
      "Criptografia AES-256",
      "Conformidade LGPD/GDPR",
      "Armazenamento georedundante"
    ],
    useCases: [
      "Proteção contra perda de dados",
      "Recuperação de desastres",
      "Conformidade regulatória",
      "Migração de dados"
    ]
  }
];

// Available tags from all features
const ALL_TAGS = Array.from(new Set(MOCK_FEATURES.flatMap(f => f.tags)));

export default function FeaturesPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [sortBy, setSortBy] = useState<"relevance" | "alphabetical">("relevance");

  // Filter features based on query and tags
  const filteredFeatures = useMemo(() => {
    let filtered = MOCK_FEATURES;

    // Filter by search query
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(feature =>
        feature.title.toLowerCase().includes(lowerQuery) ||
        feature.short.toLowerCase().includes(lowerQuery) ||
        feature.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(feature =>
        selectedTags.every(tag => feature.tags.includes(tag))
      );
    }

    // Sort results
    if (sortBy === "alphabetical") {
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }

    return filtered;
  }, [query, selectedTags, sortBy]);

  // Handle tag toggle
  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setQuery("");
    setSelectedTags([]);
  };

  // Open feature modal and track analytics
  const openFeatureModal = (feature: Feature) => {
    setSelectedFeature(feature);
    
    // Send analytics event
    fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "feature_click",
        featureId: feature.id,
        featureTitle: feature.title,
        timestamp: new Date().toISOString()
      }),
    }).catch(console.error);
  };

  // Stats for the hero section
  const stats = [
    { label: "Redução de rupturas", value: "36%" },
    { label: "Uptime garantido", value: "99.9%" },
    { label: "Integrações nativas", value: "20+" },
    { label: "Clientes satisfeitos", value: "98%" }
  ];

  return (
    <>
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
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">FUNCIONALIDADES COMPLETAS • TECNOLOGIA DE PONTA</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">
                <span className="text-gradient bg-gradient-to-r from-accent-1 via-purple-400 to-accent-2">
                  Tudo que você precisa
                </span>
                <br />
                <span className="text-black">em uma só plataforma</span>
              </h1>
              
              <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
                Descubra como o Wynx combina tecnologia de ponta com simplicidade para transformar 
                sua operação. De dashboards inteligentes a auditorias automáticas, temos tudo para 
                você escalar seu negócio.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <button
                  onClick={() => router.push("/trial")}
                  className="btn-primary px-8 py-4 text-lg font-semibold group"
                >
                  <Zap className="inline mr-2 w-5 h-5" />
                  Testar 14 Dias Grátis
                  <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    const gridSection = document.getElementById("features-grid");
                    gridSection?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-secondary px-8 py-4 text-lg font-semibold"
                >
                  <PlayCircle className="inline mr-2 w-5 h-5" />
                  Ver Demonstração
                </button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12"
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg"
                >
                  <div className="text-3xl md:text-4xl font-display font-bold text-accent-1 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-700 font-medium text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Grid Section */}
        <section id="features-grid" className="py-16">
          <div className="container-custom px-4 md:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Explore todas as <span className="text-gradient">funcionalidades</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Clique em qualquer funcionalidade para ver detalhes, benefícios e exemplos de uso
              </p>
            </div>

            {/* Filters */}
            <div className="mb-8">
              <FeatureFilter
                query={query}
                onQueryChange={setQuery}
                selectedTags={selectedTags}
                onTagToggle={toggleTag}
                availableTags={ALL_TAGS}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onClearFilters={clearFilters}
              />
            </div>

            {/* Results Info */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-700">
                  <span className="font-semibold">{filteredFeatures.length}</span> funcionalidades encontradas
                  {query && (
                    <span> para "<span className="font-semibold">{query}</span>"</span>
                  )}
                  {selectedTags.length > 0 && (
                    <span> nas tags: {selectedTags.map(tag => (
                      <span key={tag} className="inline-flex items-center ml-2">
                        <span className="bg-accent-1/10 text-accent-1 px-2 py-1 rounded text-sm">
                          {tag}
                        </span>
                      </span>
                    ))}</span>
                  )}
                </p>
                
                {filteredFeatures.length === 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-accent-1 hover:text-accent-2 font-medium text-sm"
                  >
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>

            {/* Features Grid */}
            {filteredFeatures.length > 0 ? (
              <FeatureGrid
                features={filteredFeatures}
                onFeatureClick={openFeatureModal}
              />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 bg-white rounded-3xl shadow-lg"
              >
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-display font-bold mb-2">Nenhuma funcionalidade encontrada</h3>
                <p className="text-gray-600 mb-6">
                  Tente ajustar seus filtros de busca ou explore todas as funcionalidades
                </p>
                <button
                  onClick={clearFilters}
                  className="btn-primary px-6 py-3"
                >
                  Limpar Filtros
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="container-custom px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-1/20 to-accent-2/20 text-accent-1 px-4 py-2 rounded-full mb-6">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-semibold">PRONTO PARA COMEÇAR</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                  Experimente todas as funcionalidades
                  <span className="block text-gradient mt-2">por 14 dias grátis</span>
                </h2>
                
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">
                  Junte-se a mais de 500 empresas que já transformaram suas operações com o Wynx. 
                  Sem compromisso, sem cartão de crédito necessário.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => router.push("/trial")}
                    className="btn-primary px-8 py-4 text-lg font-semibold group"
                  >
                    <Zap className="inline mr-2 w-5 h-5" />
                    Testar Gratuitamente
                    <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <Link
                    href="/demo"
                    className="btn-secondary px-8 py-4 text-lg font-semibold"
                  >
                    <PlayCircle className="inline mr-2 w-5 h-5" />
                    Ver Demonstração
                  </Link>
                </div>
                
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="grid md:grid-cols-3 gap-6 text-left">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-gray-900">Sem setup complexo</div>
                        <div className="text-gray-600 text-sm">Comece em menos de 24h</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-gray-900">Suporte dedicado</div>
                        <div className="text-gray-600 text-sm">Especialistas à disposição</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-gray-900">Cancelamento fácil</div>
                        <div className="text-gray-600 text-sm">Sem multas ou complicações</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Feature Detail Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <FeatureDetailModal
            feature={selectedFeature}
            onClose={() => setSelectedFeature(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
