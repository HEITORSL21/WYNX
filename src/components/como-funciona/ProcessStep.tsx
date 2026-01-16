'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Step } from '@/app/como-funciona/ComoFuncionaClient';

interface ProcessStepProps {
  step: Step;
  active: boolean;
  onClick: () => void;
  index: number;
  totalSteps: number;
  variant?: 'desktop' | 'mobile';
}

const ProcessStep: React.FC<ProcessStepProps> = ({ 
  step, 
  active, 
  onClick, 
  index, 
  totalSteps,
  variant = 'desktop'
}) => {
  const colorClasses = {
    blue: 'border-blue-200 bg-blue-50',
    purple: 'border-purple-200 bg-purple-50',
    green: 'border-green-200 bg-green-50',
    orange: 'border-orange-200 bg-orange-50'
  };

  const activeColorClasses = {
    blue: 'border-blue-500 bg-blue-100 shadow-lg shadow-blue-500/20',
    purple: 'border-purple-500 bg-purple-100 shadow-lg shadow-purple-500/20',
    green: 'border-green-500 bg-green-100 shadow-lg shadow-green-500/20',
    orange: 'border-orange-500 bg-orange-100 shadow-lg shadow-orange-500/20'
  };

  const iconColorClasses = {
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    green: 'text-green-600',
    orange: 'text-orange-600'
  };

  if (variant === 'mobile') {
    return (
      <motion.button
        onClick={onClick}
        className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
          active ? activeColorClasses[step.color] : colorClasses[step.color]
        }`}
        whileTap={{ scale: 0.98 }}
        aria-expanded={active}
        aria-controls={`step-${step.id}`}
        aria-label={`Passo ${step.id}: ${step.title}. ${active ? 'Expandido' : 'Clique para expandir'}`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${
              step.color === 'blue' ? 'bg-blue-100' :
              step.color === 'purple' ? 'bg-purple-100' :
              step.color === 'green' ? 'bg-green-100' :
              'bg-orange-100'
            }`}>
              <div className={iconColorClasses[step.color]}>
                {step.icon}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Passo {step.id}</div>
              <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
            </div>
          </div>
          <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
            active ? 'rotate-90' : ''
          }`} />
        </div>
        
        <p className="text-gray-600">{step.description}</p>
        
        {active && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <p className="text-gray-700 mb-3">{step.details}</p>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Duração:</span> {step.duration}
            </div>
          </motion.div>
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={`relative h-full p-8 rounded-2xl border-2 flex flex-col transition-all duration-300 ${
        active ? activeColorClasses[step.color] : colorClasses[step.color]
      } hover:shadow-lg hover:scale-[1.02]`}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      aria-expanded={active}
      aria-controls={`step-${step.id}`}
      aria-label={`Passo ${step.id}: ${step.title}. ${active ? 'Selecionado' : 'Clique para selecionar'}`}
    >
      {/* Step Number Indicator */}
      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center font-bold text-gray-700">
        {step.id}
      </div>

      {/* Connection Line (except last step) */}
      {index < totalSteps - 1 && (
        <div className="absolute top-1/2 -right-3 w-6 h-1 bg-gray-200 z-10" />
      )}

      {/* Icon */}
      <div className={`mb-6 p-4 rounded-xl ${
        step.color === 'blue' ? 'bg-blue-100' :
        step.color === 'purple' ? 'bg-purple-100' :
        step.color === 'green' ? 'bg-green-100' :
        'bg-orange-100'
      }`}>
        <div className={iconColorClasses[step.color]}>
          {step.icon}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
        <p className="text-gray-600 mb-4">{step.description}</p>
        
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            <div className="text-sm text-gray-700">
              <span className="font-medium">Duração:</span> {step.duration}
            </div>
            <ul className="text-sm text-gray-600 space-y-1">
              {step.features.slice(0, 2).map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>

      {/* Active Indicator */}
      {active && (
        <motion.div
          layoutId="activeStepIndicator"
          className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-current"
          initial={false}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </motion.button>
  );
};

export default ProcessStep;
