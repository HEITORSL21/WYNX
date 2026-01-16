'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle, Circle } from 'lucide-react';
import { Step } from '@/app/como-funciona/ComoFuncionaClient';

interface TimelineProps {
  steps: Step[];
  activeStep: string;
  onChangeStep: (stepId: string) => void;
}

const Timeline: React.FC<TimelineProps> = ({ steps, activeStep, onChangeStep }) => {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  // Função para verificar se um step está concluído
  const isCompleted = (stepId: string) => {
    const currentIndex = steps.findIndex(s => s.id === activeStep);
    const stepIndex = steps.findIndex(s => s.id === stepId);
    return stepIndex < currentIndex;
  };

  // Rolar para o step ativo
  useEffect(() => {
    if (timelineRef.current && !prefersReducedMotion) {
      const activeElement = timelineRef.current.querySelector(`[data-step="${activeStep}"]`);
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center'
        });
      }
    }
  }, [activeStep, prefersReducedMotion]);

  return (
    <div className="relative" ref={timelineRef}>
      {/* Linha central */}
      <div className="absolute left-0 right-0 top-1/2 h-1 bg-gradient-to-r from-accent-1/20 via-accent-2/20 to-transparent -translate-y-1/2" />
      
      <div className="relative flex justify-between px-4 py-8 overflow-x-auto scrollbar-hide">
        {steps.map((step, index) => {
          const completed = isCompleted(step.id);
          const active = activeStep === step.id;

          return (
            <motion.button
              key={step.id}
              data-step={step.id}
              onClick={() => onChangeStep(step.id)}
              className="flex flex-col items-center relative z-10 flex-shrink-0 w-24"
              initial={false}
              animate={{
                scale: active ? 1.1 : 1,
                y: active ? -5 : 0
              }}
              transition={{ 
                type: 'spring', 
                stiffness: 400, 
                damping: 25,
                duration: prefersReducedMotion ? 0 : 0.3 
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Passo ${step.id}: ${step.title}. ${completed ? 'Concluído' : active ? 'Ativo' : 'Pendente'}`}
            >
              {/* Ponto da timeline */}
              <div className="relative mb-4">
                {/* Anel externo para estado ativo */}
                {active && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-current"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 0.3 }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                )}

                {/* Ícone do ponto */}
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center border-2
                  ${completed 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : active
                    ? step.color === 'blue' ? 'bg-blue-500 border-blue-500' :
                      step.color === 'purple' ? 'bg-purple-500 border-purple-500' :
                      step.color === 'green' ? 'bg-green-500 border-green-500' :
                      'bg-orange-500 border-orange-500'
                    : 'bg-white border-gray-300'
                  } ${active ? 'shadow-lg' : ''}
                `}>
                  {completed ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : active ? (
                    <div className="text-white">
                      {step.icon}
                    </div>
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </div>

                {/* Número do passo */}
                <div className={`
                  absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                  ${completed ? 'bg-green-100 text-green-800' :
                    active ? 'bg-white text-gray-900' :
                    'bg-gray-100 text-gray-600'
                  }
                `}>
                  {step.id}
                </div>
              </div>

              {/* Linha de conexão (exceto último item) */}
              {index < steps.length - 1 && (
                <div className="absolute top-6 left-1/2 w-24 h-1 -ml-12">
                  <div className={`
                    absolute inset-0 bg-gradient-to-r from-current to-transparent
                    ${completed 
                      ? 'from-green-500 to-green-500/50' 
                      : active
                      ? step.color === 'blue' ? 'from-blue-500 to-blue-500/50' :
                        step.color === 'purple' ? 'from-purple-500 to-purple-500/50' :
                        step.color === 'green' ? 'from-green-500 to-green-500/50' :
                        'from-orange-500 to-orange-500/50'
                      : 'from-gray-300 to-gray-300/50'
                    }
                  `} />
                </div>
              )}

              {/* Texto */}
              <div className="text-center">
                <div className={`
                  text-sm font-semibold mb-1
                  ${completed ? 'text-green-700' :
                    active ? 'text-gray-900' :
                    'text-gray-600'
                  }
                `}>
                  {step.title}
                </div>
                <div className="text-xs text-gray-500">
                  {step.duration}
                </div>
              </div>

              {/* Tooltip para hover */}
              <div className="
                absolute bottom-full mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg 
                opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none
                whitespace-nowrap z-20
              ">
                {step.description}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Progresso da timeline */}
      <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-1 to-accent-2"
          initial={{ width: '0%' }}
          animate={{ 
            width: `${(steps.findIndex(s => s.id === activeStep) / (steps.length - 1)) * 100}%` 
          }}
          transition={{ 
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: 'easeInOut'
          }}
        />
      </div>
    </div>
  );
};

export default Timeline;
