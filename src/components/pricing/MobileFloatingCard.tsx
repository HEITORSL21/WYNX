"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Sparkles, CheckCircle2 } from 'lucide-react';

export default function MobileFloatingCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="md:hidden mx-auto mb-12 max-w-sm"
      aria-hidden="true"
    >
      <div className="relative">
        {/* Badge */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-accent-1 to-accent-2 text-black text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            RECOMENDADO PELOS CLIENTES
          </div>
        </div>

        {/* Card */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-accent-1 to-accent-2 flex items-center justify-center">
              <Zap className="w-8 h-8 text-black" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold text-white">Wynx Business</h3>
              <p className="text-gray-400 text-sm">O plano mais popular</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="text-4xl font-bold text-white mb-2">
              <span className="bg-gradient-to-r from-accent-1 to-accent-2 bg-clip-text text-transparent">
                R$ 499
              </span>
            </div>
            <p className="text-gray-400">/mês no plano anual</p>
            <div className="mt-2 text-sm text-green-400 font-medium">
              Economize R$ 1.200/ano
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {[
              "50.000 SKUs incluídos",
              "10 usuários",
              "Suporte prioritário",
              "APIs completas",
              "Backup automático"
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 bg-gradient-to-r from-accent-1 to-accent-2 text-black font-bold rounded-xl shadow-lg"
          >
            Escolher Plano
          </motion.button>
        </div>

        {/* Subtle glow */}
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-accent-1/10 to-accent-2/10 blur-xl -z-10" />
      </div>
    </motion.div>
  );
}
