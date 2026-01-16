'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Award, 
  TrendingUp,
  Clock,
  Zap,
  Shield,
  GraduationCap,
  Rocket,
  Sparkles,
  ArrowRight,
  Mail,
  Calendar,
  MapPin,
  CheckCircle
} from 'lucide-react';
import FounderCard from '@/components/sobre/FounderCard';
import Timeline from '@/components/sobre/Timeline';
import ValuesGrid from '@/components/sobre/ValuesGrid';
import TeamGrid from '@/components/sobre/TeamGrid';
import PressKit from '@/components/sobre/PressKit';

// Tipos
export type Founder = {
  id: string;
  name: string;
  role: string;
  age: number;
  bio: string;
  shortBio: string;
  photo?: string;
  skills: string[];
  funFact?: string;
  linkedin?: string;
  twitter?: string;
};

export type Milestone = {
  year: string;
  month: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: 'blue' | 'purple' | 'green' | 'orange';
};

export type Value = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
};

// Dados dos fundadores
const founders: Founder[] = [
  {
    id: '1',
    name: 'Heitor Lima',
    role: 'Co-CEO & Produto',
    age: 16,
    bio: 'Designer e estrategista de produto que liderou o design do protótipo inicial e a definição da experiência do usuário da Wynx. Com paixão por criar interfaces intuitivas que resolvem problemas reais, Heitor transformou insights de usuários em uma plataforma poderosa e acessível.',
    shortBio: 'Designer e estrategista de produto. Liderou o design do protótipo inicial e a experiência do usuário.',
    skills: ['UI/UX Design', 'Estratégia de Produto', 'Pesquisa de Usuário', 'Prototipagem'],
    funFact: 'Aprendeu design observando padrões na natureza e em jogos digitais.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: '2',
    name: 'Enzo Vitor Leal',
    role: 'Co-CEO & Engenharia',
    age: 16,
    bio: 'Engenheiro de software responsável pela arquitetura técnica do MVP e todas as integrações da plataforma. Autodidata em programação desde os 12 anos, Enzo construiu a base escalável que permite à Wynx processar milhares de transações com confiabilidade.',
    shortBio: 'Engenheiro de software responsável pela arquitetura do MVP e integrações.',
    skills: ['Arquitetura de Software', 'APIs & Integrações', 'DevOps', 'Banco de Dados'],
    funFact: 'Construiu seu primeiro servidor caseiro com peças de computadores antigos.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: '3',
    name: 'Lara Yasmin Luz',
    role: 'Co-CEO & Operações',
    age: 16,
    bio: 'Responsável por operações, implantação e relacionamento com clientes. Com talento natural para organização e processos, Lara garante que cada cliente tenha uma experiência excepcional desde a integração até o suporte contínuo.',
    shortBio: 'Responsável por operações, implantação e relacionamento com clientes.',
    skills: ['Gestão de Operações', 'Relacionamento com Clientes', 'Processos', 'Implementação'],
    funFact: 'Organizava eventos escolares desde o fundamental e já gerenciou equipes de 50+ pessoas.',
    linkedin: '#',
    twitter: '#'
  }
];

// Valores da empresa
const values: Value[] = [
  {
    id: '1',
    title: 'Inovação com Propósito',
    description: 'Criamos tecnologia que resolve problemas reais, nunca inovação pela inovação.',
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    id: '2',
    title: 'Transparência Radical',
    description: 'Acreditamos em dados abertos, comunicação clara e processos visíveis.',
    icon: <Eye className="w-6 h-6" />
  },
  {
    id: '3',
    title: 'Aprendizado Contínuo',
    description: 'Valorizamos a curiosidade e o crescimento, tanto pessoal quanto profissional.',
    icon: <GraduationCap className="w-6 h-6" />
  },
  {
    id: '4',
    title: 'Impacto Real',
    description: 'Medimos sucesso pelo valor entregue aos nossos clientes e à sociedade.',
    icon: <Target className="w-6 h-6" />
  },
  {
    id: '5',
    title: 'Colaboração Genuína',
    description: 'Trabalhamos juntos com respeito, diversidade de pensamento e apoio mútuo.',
    icon: <Users className="w-6 h-6" />
  },
  {
    id: '6',
    title: 'Velocidade com Qualidade',
    description: 'Movemos rápido, mas nunca comprometemos a excelência do que entregamos.',
    icon: <Zap className="w-6 h-6" />
  }
];

// Estatísticas da empresa
const stats = [
  { label: 'Projetos Concluídos', value: '50+' },
  { label: 'Clientes Satisfeitos', value: '100+' },
  { label: 'Uptime da Plataforma', value: '99.9%' },
  { label: 'Redução de Rupturas', value: '36%' }
];

export default function SobreClient() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [selectedFounder, setSelectedFounder] = useState<Founder | null>(null);

  const handleStartTrial = () => {
    router.push('/trial');
  };

  const handleContactSales = () => {
    router.push('/contato?source=sobre');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-1/10 via-accent-2/5 to-transparent" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-1/10 rounded-full text-accent-1 text-sm font-medium mb-6">
                <Rocket className="w-4 h-4" />
                De projeto escolar a solução real
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="text-gradient">Sobre a Wynx</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Começamos como um projeto de escola e hoje ajudamos empresas a transformarem 
                sua gestão de estoque com tecnologia simples e poderosa.
              </p>
            </motion.div>

            {/* Estatísticas */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-gradient">Nossa História</span>
              </h2>
              
              <div className="space-y-6 text-gray-700">
                <p className="text-lg">
                  A Wynx nasceu em 2025 como trabalho para uma disciplina de projeto integrador 
                  na escola. Três estudantes — Heitor Lima, Enzo Vitor Leal e Lara Yasmin Luz, 
                  cada um com 16 anos na época — identificaram um problema comum: empresas 
                  locais sofriam com rupturas de estoque e falta de visibilidade sobre seus 
                  inventários.
                </p>
                
                <p className="text-lg">
                  O que começou como um protótipo para nota escolar rapidamente mostrou potencial 
                  real. Professores, donos de pequenos negócios e até investidores locais viram 
                  valor na solução. Em poucos meses, o projeto ganhou tração e evoluiu para um 
                  MVP funcional.
                </p>
                
                <p className="text-lg">
                  Hoje, a Wynx é uma plataforma SaaS completa que ajuda empresas de todos os 
                  tamanhos a terem controle total sobre seus estoques, reduzir perdas e tomar 
                  decisões baseadas em dados.
                </p>
              </div>

              {/* Destaques da Jornada */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-semibold text-blue-900">Origem</div>
                    <div className="text-sm text-blue-700">Projeto Escolar</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl">
                  <Rocket className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-semibold text-green-900">Evolução</div>
                    <div className="text-sm text-green-700">Startup em Crescimento</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-accent-1/20 to-accent-2/20 rounded-3xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                      <Target className="w-6 h-6 text-accent-1" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Missão</h3>
                      <p className="text-gray-700">
                        Entregar ferramentas simples e poderosas para que empresas reduzam rupturas, 
                        otimizem inventário e tomem decisões rápidas orientadas por dados.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                      <Eye className="w-6 h-6 text-accent-2" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Visão</h3>
                      <p className="text-gray-700">
                        Ser a plataforma de referência em gestão de operações para médias e grandes 
                        empresas na América Latina.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Nossa Jornada</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Da ideia inicial à plataforma que é hoje, cada marco representa aprendizado e crescimento.
            </p>
          </div>
          
          <Timeline />
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Nossos Valores</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Princípios que guiam cada decisão e ação na Wynx.
            </p>
          </div>
          
          <ValuesGrid values={values} />
        </div>
      </section>

      {/* Equipe Fundadora */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">A Equipe Fundadora</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Jovens, determinados e apaixonados por transformar operações com tecnologia.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-1/10 rounded-full text-accent-1 text-sm font-medium mt-6">
              <Users className="w-4 h-4" />
              Todos com 16 anos — provando que idade não limita impacto
            </div>
          </div>
          
          <TeamGrid 
            founders={founders}
            onFounderSelect={setSelectedFounder}
          />
          
          {/* Nota sobre privacidade */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              <Shield className="w-4 h-4 inline mr-1" />
              Respeitamos a privacidade de nossa equipe. As informações compartilhadas são 
              públicas com consentimento. Para mais detalhes sobre nossos fundadores, 
              entre em contato através de nossos canais oficiais.
            </p>
          </div>
        </div>
      </section>

      {/* Press & Reconhecimentos */}
      <PressKit />

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-accent-1/10 to-accent-2/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Faça parte da nossa história
              </h2>
              
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Crescemos rápido, mas mantemos a mesma ambição do primeiro dia: 
                ajudar operações reais a operar melhor. Quer testar como podemos ajudar sua empresa?
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleStartTrial}
                  className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                >
                  Testar grátis por 14 dias
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <button
                  onClick={handleContactSales}
                  className="btn-secondary px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-accent-1 transition-colors duration-300 flex items-center justify-center gap-3"
                >
                  <Mail className="w-5 h-5" />
                  Falar com a equipe
                </button>
              </div>

              {/* Microcopy de privacidade */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                  <CheckCircle className="w-4 h-4 inline mr-1 text-green-500" />
                  Ao nos contactar, seus dados serão usados apenas para responder à sua solicitação, 
                  conforme nossa <Link href="/privacidade" className="text-accent-1 hover:underline">Política de Privacidade</Link>.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
