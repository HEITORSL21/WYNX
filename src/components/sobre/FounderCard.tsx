'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, User, Award, Zap } from 'lucide-react';
import Image from 'next/image';
import { Founder } from '@/app/sobre/SobreClient';

interface FounderCardProps {
  founder: Founder;
  onClick?: () => void;
}

const FounderCard: React.FC<FounderCardProps> = ({ founder, onClick }) => {
  // Gerar placeholder de avatar baseado no nome
  const getAvatarUrl = (name: string) => {
    const initials = name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=256&bold=true&font-size=0.5`;
  };

  return (
    <motion.article
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 cursor-pointer group"
      aria-label={`Conheça ${founder.name}, ${founder.role}`}
    >
      {/* Cabeçalho do card */}
      <div className="flex items-start gap-6">
        {/* Avatar */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-accent-1/20 to-accent-2/20 flex items-center justify-center">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image
                src={getAvatarUrl(founder.name)}
                alt={`Foto de ${founder.name}`}
                width={80}
                height={80}
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
          
          {/* Indicador de idade */}
          <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-accent-1 to-accent-2 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            {founder.age} anos
          </div>
        </div>

        {/* Informações principais */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-accent-1 transition-colors duration-300">
            {founder.name}
          </h3>
          <p className="text-lg font-medium text-gray-600 mt-1">
            {founder.role}
          </p>
          
          {/* Bio curta */}
          <p className="text-gray-700 mt-4 line-clamp-2">
            {founder.shortBio}
          </p>

          {/* Skills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {founder.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Redes sociais (se disponíveis) */}
      {(founder.linkedin || founder.twitter) && (
        <div className="mt-6 pt-6 border-t border-gray-100 flex gap-4">
          {founder.linkedin && (
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors duration-300"
              aria-label={`LinkedIn de ${founder.name}`}
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-sm">LinkedIn</span>
            </a>
          )}
          {founder.twitter && (
            <a
              href={founder.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 hover:text-blue-400 transition-colors duration-300"
              aria-label={`Twitter de ${founder.name}`}
            >
              <Twitter className="w-4 h-4" />
              <span className="text-sm">Twitter</span>
            </a>
          )}
        </div>
      )}

      {/* Fun fact (se disponível) */}
      {founder.funFact && (
        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="font-medium">Fato interessante:</span>
          </div>
          <p className="text-sm text-gray-700 mt-1">
            {founder.funFact}
          </p>
        </div>
      )}

      {/* Botão para ver mais */}
      <div className="mt-6 text-center">
        <button className="text-accent-1 hover:text-accent-2 text-sm font-medium group-hover:underline transition-colors duration-300">
          Conheça mais sobre {founder.name.split(' ')[0]} →
        </button>
      </div>
    </motion.article>
  );
};

export default FounderCard;
