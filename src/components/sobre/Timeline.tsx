'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Target, Users, Rocket, Award, Star, TrendingUp, Zap } from 'lucide-react';

type Milestone = {
  id: string;
  year: string;
  month: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: 'blue' | 'purple' | 'green' | 'orange';
};

const milestones: Milestone[] = [
  {
    id: '1',
    year: '2025',
    month: 'Março',
    title: 'Ideia Inicial',
    description: 'Heitor, Enzo e Lara identificam o problema de gestão de estoque em empresas locais durante aula de empreendedorismo.',
    icon: <Target className="w-6 h-6" />,
    color: 'blue'
  },
  {
    id: '2',
    year: '2025',
    month: 'Maio',
    title: 'Primeiro Protótipo',
    description: 'Desenvolvimento do MVP inicial como trabalho escolar. Recebe nota máxima e feedback positivo de professores.',
    icon: <Rocket className="w-6 h-6" />,
    color: 'purple'
  },
  {
    id: '3',
    year: '2025',
    month: 'Setembro',
    title: 'Primeiros Testes',
    description: '3 empresas locais aceitam testar a plataforma. Feedback dos usuários guia melhorias significativas.',
    icon: <Users className="w-6 h-6" />,
    color: 'green'
  },
  {
    id: '4',
    year: '2026',
    month: 'Janeiro',
    title: 'Lançamento Oficial',
    description: 'Wynx se torna startup oficial. Lançamento da versão 1.0 com funcionalidades completas de gestão.',
    icon: <Zap className="w-6 h-6" />,
    color: 'orange'
  },
  {
    id: '5',
    year: '2026',
    month: 'Março',
    title: 'Primeiro Cliente Pago',
    description: 'Contrato assinado com rede de varejo local. Validação do modelo de negócios.',
    icon: <TrendingUp className="w-6 h-6" />,
    color: 'blue'
  },
  {
    id: '6',
    year: '2026',
    month: 'Atual',
    title: 'Crescimento Contínuo',
    description: 'Expansão para 5 estados brasileiros. Time de 8 colaboradores. Plataforma processando milhares de transações.',
    icon: <Star className="w-6 h-6" />,
    color: 'purple'
  }
];

const Timeline: React.FC = () => {
  const [activeMilestone, setActiveMilestone] = useState<string>(milestones[0].id);

  const activeMilestoneData = milestones.find(m => m.id === activeMilestone);

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 border-blue-200',
    purple: 'bg-purple-100 text-purple-600 border-purple-200',
    green: 'bg-green-100 text-green-600 border-green-200',
    orange: 'bg-orange-100 text-orange-600 border-orange-200'
  };

  const activeColorClasses = {
    blue: 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/30',
    purple: 'bg-purple-500 text-white border-purple-500 shadow-lg shadow-purple-500/30',
    green: 'bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/30',
    orange: 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/30'
  };

  return (
    <div className="relative">
      {/* Desktop Timeline */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Linha do tempo */}
          <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-accent-1/20 via-accent-2/20 to-transparent -translate-y-1/2" />
          
          {/* Pontos da timeline */}
          <div className="relative flex justify-between">
            {milestones.map((milestone, index) => (
              <motion.button
                key={milestone.id}
                onClick={() => setActiveMilestone(milestone.id)}
                className="relative flex flex-col items-center z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                aria-label={`Marco: ${milestone.title} em ${milestone.month} de ${milestone.year}`}
              >
                {/* Ponto */}
                <div className={`
                  w-16 h-16 rounded-full border-4 flex items-center justify-center mb-4 transition-all duration-300
                  ${activeMilestone === milestone.id 
                    ? activeColorClasses[milestone.color] 
                    : colorClasses[milestone.color]
                  } ${activeMilestone === milestone.id ? 'scale-110' : ''}
                `}>
                  {milestone.icon}
                </div>

                {/* Data */}
                <div className="text-center mb-2">
                  <div className="text-sm font-semibold text-gray-900">{milestone.month}</div>
                  <div className="text-xl font-bold text-gray-700">{milestone.year}</div>
                </div>

                {/* Linha de conexão */}
                {index < milestones.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-current to-transparent opacity-30" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Detalhe do marco ativo */}
        <AnimatePresence mode="wait">
          {activeMilestoneData && (
            <motion.div
              key={activeMilestone}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-16"
            >
              <div className={`
                rounded-2xl p-8 border-2
                ${activeMilestoneData.color === 'blue' ? 'bg-blue-50 border-blue-100' :
                  activeMilestoneData.color === 'purple' ? 'bg-purple-50 border-purple-100' :
                  activeMilestoneData.color === 'green' ? 'bg-green-50 border-green-100' :
                  'bg-orange-50 border-orange-100'
                }
              `}>
                <div className="flex items-start gap-6">
                  <div className={`
                    p-4 rounded-xl
                    ${activeMilestoneData.color === 'blue' ? 'bg-blue-100' :
                      activeMilestoneData.color === 'purple' ? 'bg-purple-100' :
                      activeMilestoneData.color === 'green' ? 'bg-green-100' :
                      'bg-orange-100'
                    }
                  `}>
                    <div className={`
                      ${activeMilestoneData.color === 'blue' ? 'text-blue-600' :
                        activeMilestoneData.color === 'purple' ? 'text-purple-600' :
                        activeMilestoneData.color === 'green' ? 'text-green-600' :
                        'text-orange-600'
                      }
                    `}>
                      {activeMilestoneData.icon}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {activeMilestoneData.title}
                      </h3>
                      <div className="flex items-center gap-1 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                          {activeMilestoneData.month} de {activeMilestoneData.year}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 text-lg">
                      {activeMilestoneData.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Timeline */}
      <div className="lg:hidden space-y-8">
        {milestones.map((milestone, index) => (
          <motion.div
            key={milestone.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="relative"
          >
            {/* Linha vertical */}
            {index < milestones.length - 1 && (
              <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-accent-1/20 to-transparent" />
            )}

            <div className="flex gap-6">
              {/* Ícone e data */}
              <div className="flex-shrink-0">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center border-2
                  ${activeMilestone === milestone.id 
                    ? activeColorClasses[milestone.color] 
                    : colorClasses[milestone.color]
                  }
                `}>
                  {milestone.icon}
                </div>
                <div className="text-center mt-2">
                  <div className="text-xs font-semibold text-gray-900">
                    {milestone.month}
                  </div>
                  <div className="text-sm font-bold text-gray-700">
                    {milestone.year}
                  </div>
                </div>
              </div>

              {/* Conteúdo */}
              <div 
                className={`
                  flex-1 rounded-xl p-6 cursor-pointer transition-all duration-300
                  ${activeMilestone === milestone.id 
                    ? 'bg-gradient-to-r from-gray-50 to-white border-2 shadow-lg' 
                    : 'bg-gray-50 hover:bg-gray-100'
                  }
                `}
                onClick={() => setActiveMilestone(milestone.id)}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {milestone.title}
                </h3>
                <p className="text-gray-700">
                  {milestone.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
