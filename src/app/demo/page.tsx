"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, Zap, BarChart3, Users, Shield, Clock, 
  ArrowRight, ArrowLeft, Play, Pause, SkipBack, SkipForward, 
  X, ExternalLink, Loader2, Settings, Download, Eye, RotateCw
} from 'lucide-react';

export default function DemoPage() {
  const router = useRouter();
  const [activeDemo, setActiveDemo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [loadingDemoStart, setLoadingDemoStart] = useState(false);
  const [demoSession, setDemoSession] = useState<{ sessionId: string; expiresAt: string } | null>(null);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [simulatorProgress, setSimulatorProgress] = useState(0);
  const [simulatorData, setSimulatorData] = useState<any[]>([]);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const AUTOPLAY_INTERVAL = 4000;

  const demos = [
    {
      id: 1,
      title: "Dashboard Inteligente",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "blue",
      features: [
        "Visualização de dados em tempo real",
        "Gráficos interativos e personalizáveis",
        "KPIs automatizados",
        "Exportação em múltiplos formatos"
      ],
      simulatorComponent: "DashboardSimulator"
    },
    {
      id: 2,
      title: "Auditorias Automáticas",
      icon: <Shield className="w-6 h-6" />,
      color: "blue",
      features: [
        "Scan contínuo de vulnerabilidades",
        "Relatórios de conformidade",
        "Recomendações inteligentes",
        "Histórico detalhado"
      ],
      simulatorComponent: "AuditSimulator"
    },
    {
      id: 3,
      title: "Gestão de Equipe",
      icon: <Users className="w-6 h-6" />,
      color: "blue",
      features: [
        "Controle de acesso granular",
        "Logs de atividade detalhados",
        "Workflows colaborativos",
        "Notificações em tempo real"
      ],
      simulatorComponent: "TeamSimulator"
    }
  ];

  const steps = [
    { number: "01", title: "Cadastro Rápido", desc: "Crie sua conta em 30 segundos" },
    { number: "02", title: "Configuração", desc: "Personalize conforme sua necessidade" },
    { number: "03", title: "Teste Completo", desc: "Use todas as funcionalidades por 14 dias" },
    { number: "04", title: "Decisão", desc: "Escolha o plano ideal para você" }
  ];

  // Função para iniciar a demo
  async function startDemo() {
    try {
      setLoadingDemoStart(true);
      
      // Chamada à API mock para criar sessão
      const res = await fetch("/api/demo/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      
      if (!res.ok) throw new Error("Falha ao iniciar a demo");
      const data = await res.json();
      
      setDemoSession(data);
      setIsPlaying(true);
      setShowDemoModal(true);
      
      // Inicializar dados do simulador
      initializeSimulatorData();
      
      // Analytics
      fetch("/api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          event: "demo_started", 
          sessionId: data.sessionId, 
          demo: demos[activeDemo].title,
          timestamp: new Date().toISOString()
        }),
      }).catch(console.error);
      
    } catch (err) {
      console.error(err);
      alert("Não foi possível iniciar a demonstração. Tente novamente.");
    } finally {
      setLoadingDemoStart(false);
    }
  }

  // Inicializar dados do simulador
  const initializeSimulatorData = () => {
    const mockData = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      timestamp: new Date(Date.now() - i * 60000).toLocaleTimeString(),
      value: Math.random() * 100,
      status: i % 3 === 0 ? 'success' : i % 3 === 1 ? 'warning' : 'error'
    }));
    setSimulatorData(mockData);
  };

  // Efeito para autoplay
  useEffect(() => {
    if (showDemoModal && isPlaying) {
      autoplayRef.current = setInterval(() => {
        setActiveDemo((prev) => (prev + 1) % demos.length);
        setSimulatorProgress(0);
      }, AUTOPLAY_INTERVAL);
    }
    
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
        autoplayRef.current = null;
      }
    };
  }, [showDemoModal, isPlaying]);

  // Efeito para progresso do simulador
  useEffect(() => {
    if (showDemoModal && isPlaying) {
      const progressInterval = setInterval(() => {
        setSimulatorProgress(prev => {
          if (prev >= 100) {
            return 0;
          }
          return prev + 1;
        });
      }, AUTOPLAY_INTERVAL / 100);
      
      return () => clearInterval(progressInterval);
    }
  }, [showDemoModal, isPlaying]);

  // Função para abrir simulador completo
  const openFullSimulator = () => {
    const demoId = demos[activeDemo].id;
    const sessionId = demoSession?.sessionId || "local_demo";
    
    // Analytics
    fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        event: "open_simulator", 
        sessionId,
        demoId,
        demoTitle: demos[activeDemo].title
      }),
    }).catch(console.error);
    
    // Navegar para a página inicial com parâmetros do simulador
    router.push(`/?simulator=${demoId}&session=${sessionId}&mode=demo`);
  };

  // Função para fechar modal e finalizar sessão
  const closeDemoModal = async () => {
    setIsPlaying(false);
    setShowDemoModal(false);
    
    if (demoSession) {
      try {
        await fetch("/api/demo/stop", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: demoSession.sessionId })
        });
      } catch (error) {
        console.error("Error stopping session:", error);
      }
    }
    
    setDemoSession(null);
    setSimulatorProgress(0);
  };

  // Simular dados do dashboard
  const simulateDashboardData = () => {
    const now = new Date();
    return {
      users: Math.floor(Math.random() * 1000) + 500,
      audits: Math.floor(Math.random() * 100) + 20,
      alerts: Math.floor(Math.random() * 10),
      uptime: 99.9 + Math.random() * 0.1,
      lastUpdated: now.toLocaleTimeString()
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-pink-50 pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-100/20 via-purple-100/20 to-accent-2/20" />
        <div className="container-custom px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">DEMO INTERATIVA • 14 DIAS GRATUITOS</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
              <span className="text-gradient bg-gradient-to-r from-accent-1 via-purple-300 to-accent-2">
                Experimente o Wynx
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Teste todas as funcionalidades com nossa demonstração interativa. 
              <span className="block mt-2 font-semibold">Sem compromisso, sem cartão de crédito.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={startDemo}
                disabled={loadingDemoStart}
                className="btn-primary px-8 py-4 text-lg font-semibold group flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loadingDemoStart ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Iniciando Demo...
                  </>
                ) : (
                  <>
                    Iniciar Demonstração Gratuita
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
              
              <Link 
                href="#features" 
                className="btn-secondary px-8 py-4 text-lg font-semibold flex items-center justify-center gap-2"
              >
                <Eye className="w-5 h-5" />
                Explorar Funcionalidades
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Demo Steps */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 card-hover"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center mx-auto mb-4">
                  <span className="font-display font-bold text-black">{step.number}</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Features */}
      <section id="features" className="py-16 bg-gradient-to-b from-white to-purple-50">
        <div className="container-custom px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Explore as <span className="text-gradient">Funcionalidades</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Clique em cada funcionalidade para ver uma demonstração interativa
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {demos.map((demo, index) => (
              <motion.div
                key={demo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`cursor-pointer transition-all duration-300 ${activeDemo === index ? 'ring-4 ring-accent-1/50 scale-105' : 'hover:scale-102'}`}
                onClick={() => {
                  setActiveDemo(index);
                  if (showDemoModal) {
                    setSimulatorProgress(0);
                  }
                }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg h-full hover:shadow-xl transition-all">
                  <div className={`${demo.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                    <div className="text-white">{demo.icon}</div>
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">{demo.title}</h3>
                  <ul className="space-y-3 mb-6">
                    {demo.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">Status:</span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        Disponível na demo
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Active Demo Preview */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl mb-8">
            <div className="p-6 bg-gradient-to-r from-gray-900 to-black">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {demos[activeDemo].title} - Demonstração Interativa
                  </h3>
                  <p className="text-gray-300 text-sm mt-1">
                    Sessão: {demoSession ? demoSession.sessionId : 'Não iniciada'} • Modo: {isPlaying ? 'Autoplay' : 'Manual'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-2 mb-6">
                <div 
                  className="bg-gradient-to-r from-accent-1 to-accent-2 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${simulatorProgress}%` }}
                />
              </div>
              
              {/* Simulator Preview */}
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="bg-gray-900 rounded-lg p-4">
                    <div className="text-gray-400 text-xs mb-1">Usuários Ativos</div>
                    <div className="text-2xl font-bold text-white">{simulateDashboardData().users}</div>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-4">
                    <div className="text-gray-400 text-xs mb-1">Auditorias Hoje</div>
                    <div className="text-2xl font-bold text-white">{simulateDashboardData().audits}</div>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-4">
                    <div className="text-gray-400 text-xs mb-1">Alertas</div>
                    <div className="text-2xl font-bold text-red-400">{simulateDashboardData().alerts}</div>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-4">
                    <div className="text-gray-400 text-xs mb-1">Uptime</div>
                    <div className="text-2xl font-bold text-green-400">{simulateDashboardData().uptime.toFixed(1)}%</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-gray-400 text-sm">
                    Última atualização: {new Date().toLocaleTimeString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg flex items-center gap-2 hover:bg-gray-600"
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                      {isPlaying ? 'Pausar' : 'Continuar'}
                    </button>
                    <button
                      onClick={() => setActiveDemo((a) => (a + 1) % demos.length)}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg flex items-center gap-2 hover:bg-gray-600"
                    >
                      <SkipForward size={16} />
                      Próximo
                    </button>
                    <button
                      onClick={openFullSimulator}
                      className="px-4 py-2 bg-accent-1 text-black font-semibold rounded-lg flex items-center gap-2 hover:bg-yellow-500"
                    >
                      <ExternalLink size={16} />
                      Abrir Simulador Completo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Demo Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setActiveDemo((a) => (a - 1 + demos.length) % demos.length)}
              className="btn-secondary px-6 py-3"
            >
              <SkipBack size={18} />
              Anterior
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="btn-primary px-6 py-3"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? 'Pausar Autoplay' : 'Iniciar Autoplay'}
            </button>
            
            <button
              onClick={() => setActiveDemo((a) => (a + 1) % demos.length)}
              className="btn-secondary px-6 py-3"
            >
              Próximo
              <SkipForward size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="container-custom px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-display font-bold mb-6">
              Pronto para começar?
              <span className="block text-gradient mt-2">Clique para iniciar a demo interativa</span>
            </h2>
            <p className="text-gray-700 mb-8 text-lg">
              Experimente todas as funcionalidades do Wynx por 14 dias gratuitamente
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={startDemo}
                disabled={loadingDemoStart}
                className="btn-primary px-8 py-4 text-lg font-semibold flex items-center justify-center gap-2"
              >
                {loadingDemoStart ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Preparando Demo...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Iniciar Demo Interativa
                  </>
                )}
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-black font-semibold hover:text-gray-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar para Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={closeDemoModal}
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-gray-900 to-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                      {demos[activeDemo].icon}
                      {demos[activeDemo].title} - Simulador Interativo
                    </h3>
                    <p className="text-gray-300 text-sm mt-1">
                      Sessão: <span className="font-mono text-accent-1">{demoSession?.sessionId}</span> • 
                      Expira: {demoSession?.expiresAt ? new Date(demoSession.expiresAt).toLocaleDateString() : '—'}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="px-4 py-2 bg-gray-800 text-white rounded-lg flex items-center gap-2 hover:bg-gray-700"
                      title={isPlaying ? 'Pausar autoplay' : 'Continuar autoplay'}
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                      {isPlaying ? 'Pausar' : 'Continuar'}
                    </button>
                    
                    <button
                      onClick={openFullSimulator}
                      className="px-4 py-2 bg-accent-1 text-black font-semibold rounded-lg flex items-center gap-2 hover:bg-yellow-500"
                    >
                      <ExternalLink size={18} />
                      Abrir em Tela Cheia
                    </button>
                    
                    <button
                      onClick={closeDemoModal}
                      className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800"
                      title="Fechar simulador"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>
                
                {/* Progress and Controls */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-accent-1 to-accent-2 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${simulatorProgress}%` }}
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveDemo((a) => (a - 1 + demos.length) % demos.length)}
                      className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800"
                      title="Funcionalidade anterior"
                    >
                      <SkipBack size={20} />
                    </button>
                    
                    <span className="text-gray-300 text-sm">
                      {activeDemo + 1} / {demos.length}
                    </span>
                    
                    <button
                      onClick={() => setActiveDemo((a) => (a + 1) % demos.length)}
                      className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800"
                      title="Próxima funcionalidade"
                    >
                      <SkipForward size={20} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Modal Body - Simulator */}
              <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                <div className="grid grid-cols-3 gap-6 mb-6">
                  {/* Current Demo Info */}
                  <div className="col-span-2">
                    <h4 className="text-lg font-bold mb-4">Demonstração em Andamento</h4>
                    <div className="bg-white rounded-xl p-4 shadow-lg">
                      <div className="space-y-3">
                        {demos[activeDemo].features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index === 0 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                              {index === 0 ? '✓' : index + 1}
                            </div>
                            <span className={index === 0 ? 'font-medium text-gray-900' : 'text-gray-600'}>
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4 shadow-lg">
                      <h5 className="font-bold mb-3">Status da Sessão</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Modo:</span>
                          <span className="font-medium">{isPlaying ? 'Autoplay' : 'Manual'}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progresso:</span>
                          <span className="font-medium">{simulatorProgress}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Tempo Restante:</span>
                          <span className="font-medium text-accent-1">13:45 min</span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => {
                        // Analytics para download de dados de demonstração
                        fetch("/api/analytics/event", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ 
                            event: "demo_data_export", 
                            sessionId: demoSession?.sessionId,
                            demoId: demos[activeDemo].id
                          }),
                        }).catch(console.error);
                        
                        alert('Dados da demonstração preparados para download!');
                      }}
                      className="w-full btn-secondary flex items-center justify-center gap-2 py-3"
                    >
                      <Download size={18} />
                      Exportar Dados da Demo
                    </button>
                  </div>
                </div>
                
                {/* Live Data Visualization */}
                <div className="bg-white rounded-xl p-6 shadow-lg mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold">Dados em Tempo Real</h5>
                    <button 
                      onClick={initializeSimulatorData}
                      className="text-sm text-gray-600 hover:text-black flex items-center gap-1"
                    >
                      <RotateCw size={14} />
                      Atualizar Dados
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-4">
                      <div className="text-pink-600 text-sm font-medium">Sessões Ativas</div>
                      <div className="text-3xl font-bold text-gray-900">1,248</div>
                      <div className="text-green-600 text-xs">+12% hoje</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
                      <div className="text-purple-600 text-sm font-medium">Auditorias Hoje</div>
                      <div className="text-3xl font-bold text-gray-900">89</div>
                      <div className="text-green-600 text-xs">+8% hoje</div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                      <div className="text-blue-600 text-sm font-medium">Tempo Médio</div>
                      <div className="text-3xl font-bold text-gray-900">2.4s</div>
                      <div className="text-red-600 text-xs">-0.3s vs ontem</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                      <div className="text-green-600 text-sm font-medium">Satisfação</div>
                      <div className="text-3xl font-bold text-gray-900">98%</div>
                      <div className="text-green-600 text-xs">+2% este mês</div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Use os controles para explorar todas as funcionalidades
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setActiveDemo(0);
                        setIsPlaying(true);
                        setSimulatorProgress(0);
                      }}
                      className="px-4 py-2 text-sm text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg"
                    >
                      Reiniciar Tour
                    </button>
                    
                    <button
                      onClick={() => router.push('/contato?source=demo')}
                      className="px-6 py-2 bg-black text-white font-medium rounded-lg hover:bg-gray-800"
                    >
                      Falar com Especialista
                    </button>
                    
                    <button
                      onClick={() => {
                        // Finalizar demo e ir para planos
                        closeDemoModal();
                        router.push('/precos?source=demo_completed');
                      }}
                      className="btn-primary px-6 py-2"
                    >
                      Ver Planos e Preços
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
