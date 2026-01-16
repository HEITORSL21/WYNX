'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Value } from '@/app/sobre/SobreClient';

interface ValuesGridProps {
  values: Value[];
}

const ValuesGrid: React.FC<ValuesGridProps> = ({ values }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {values.map((value, index) => (
        <motion.div
          key={value.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          whileHover={{ y: -8, transition: { duration: 0.2 } }}
          className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-accent-1/50 hover:shadow-xl transition-all duration-300 group"
        >
          {/* Ícone */}
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-1/10 to-accent-2/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <div className="text-gradient">
              {value.icon}
            </div>
          </div>

          {/* Título e descrição */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gradient transition-colors duration-300">
            {value.title}
          </h3>
          
          <p className="text-gray-700 leading-relaxed">
            {value.description}
          </p>

          {/* Elemento decorativo */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="w-8 h-1 bg-gradient-to-r from-accent-1 to-accent-2 rounded-full group-hover:w-full transition-all duration-300" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ValuesGrid;
