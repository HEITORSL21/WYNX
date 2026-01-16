'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Sparkles, Target, Zap } from 'lucide-react';
import FounderCard from './FounderCard';
import { Founder } from '@/app/sobre/SobreClient';

interface TeamGridProps {
  founders: Founder[];
  onFounderSelect?: (founder: Founder) => void;
}

const TeamGrid: React.FC<TeamGridProps> = ({ founders, onFounderSelect }) => {
  const handleFounderClick = (founder: Founder) => {
    if (onFounderSelect) {
      onFounderSelect(founder);
    }
  };

  return (
    <div>
      {/* Introdução da equipe */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-1/10 to-accent-2/10 rounded-full text-accent-1 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Energia jovem, visão madura
        </div>
        
        <p className="text-lg text-gray-700 mb-6">
          Acreditamos que diversidade de idade traz perspectivas únicas. Nossa equipe fundadora 
          combina a energia da juventude com o compromisso de entregar soluções robustas e confiáveis.
        </p>
      </div>

      {/* Grid de fundadores */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {founders.map((founder, index) => (
          <motion.div
            key={founder.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <FounderCard 
              founder={founder} 
              onClick={() => handleFounderClick(founder)}
            />
          </motion.div>
        ))}
      </div>

      {/* Diferenciais da equipe */}
      <div className="mt-16 grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Velocidade de Aprendizado</h4>
          <p className="text-gray-700 text-sm">
            Aprendemos rápido, adaptamos mais rápido ainda. Novas tecnologias não são barreiras.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Foco no Cliente</h4>
          <p className="text-gray-700 text-sm">
            Entendemos as necessidades reais porque falamos diretamente com quem usa nossa solução.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-green-600" />
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Colaboração Igualitária</h4>
          <p className="text-gray-700 text-sm">
            Sem hierarquias rígidas. Todas as vozes têm o mesmo peso nas decisões importantes.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default TeamGrid;
