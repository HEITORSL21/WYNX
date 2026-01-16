// src/components/features/FeatureCard.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Feature } from "@/types/feature";
import { 
  BarChart3, Shield, Users, Cloud, TrendingUp, 
  Cpu, Globe, Bell, FileText, Settings, LineChart, Database 
} from "lucide-react";

// Mapeamento de ícones
const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Cloud: <Cloud className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
  Bell: <Bell className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Settings: <Settings className="w-6 h-6" />,
  LineChart: <LineChart className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />
};

interface FeatureCardProps {
  feature: Feature;
  onClick: (feature: Feature) => void;
}

export default function FeatureCard({ feature, onClick }: FeatureCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(feature)}
      className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 h-full flex flex-col border border-transparent hover:border-accent-1/20"
      role="button"
      tabIndex={0}
      aria-label={`Ver detalhes da funcionalidade: ${feature.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(feature);
        }
      }}
    >
      {/* Icon and Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
          <div className="text-white">
            {iconMap[feature.icon || 'BarChart3'] || <BarChart3 className="w-6 h-6" />}
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-display font-bold text-gray-900 mb-2 group-hover:text-accent-1 transition-colors">
            {feature.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {feature.short}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="mt-auto pt-4 border-t border-gray-100">
        <div className="flex flex-wrap gap-2">
          {feature.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full group-hover:bg-accent-1/10 group-hover:text-accent-1 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-1 to-accent-2 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.article>
  );
}
