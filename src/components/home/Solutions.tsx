'use client'

import { motion } from 'framer-motion'
import { useAppContext } from '@/components/Providers'

const solutions = [
  {
    title: 'Operações',
    subtitle: 'Controle Total em Tempo Real',
    description: 'Recebimento, vendas, inventário cíclico e ajustes — tudo sincronizado. Offline-first para nunca parar.',
    features: ['Scan de código de barras', 'Modo offline', 'Alertas inteligentes', 'Rastreio de lotes'],
    icon: '📦',
    gradient: 'from-pink-200 via-pink-100 to-white',
  },
  {
    title: 'Criatividade',
    subtitle: 'AI que Escreve e Testa',
    description: 'Gere descrições persuasivas em segundos. Teste A/B automatizado para descobrir o que converte mais.',
    features: ['3 variações AI', 'Templates prontos', 'A/B testing', 'Métricas em tempo real'],
    icon: '✨',
    gradient: 'from-purple-200 via-purple-100 to-white',
  },
  {
    title: 'Insights',
    subtitle: 'Dados que Guiam Decisões',
    description: 'ROP calculado, giro de estoque, relatórios de desempenho. Saiba o que pedir e quando.',
    features: ['Cálculo ROP', 'Giro de estoque', 'Previsão de demanda', 'Dashboards visuais'],
    icon: '📊',
    gradient: 'from-accent-2/30 via-accent-2/10 to-white',
  },
]

export default function Solutions() {
  const { reduceMotion } = useAppContext()

  return (
    <section className="section-padding bg-gradient-to-b from-white via-pink-100/20 to-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-4">
            Como o <span className="text-gradient">WYNX</span> resolve
          </h2>
          <p className="text-xl text-black/70 max-w-2xl mx-auto">
            Três pilares que transformam estoque em venda
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              className={`card-hover bg-gradient-to-br ${solution.gradient} p-8 relative overflow-hidden`}
              initial={reduceMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Icon */}
              <div className="text-6xl mb-4">{solution.icon}</div>
              
              {/* Title */}
              <h3 className="text-2xl font-display font-bold text-black mb-2">
                {solution.title}
              </h3>
              <p className="text-sm font-semibold text-accent-1 mb-4">
                {solution.subtitle}
              </p>
              
              {/* Description */}
              <p className="text-black/80 mb-6 leading-relaxed">
                {solution.description}
              </p>
              
              {/* Features */}
              <ul className="space-y-2">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-black/70">
                    <svg className="w-5 h-5 text-accent-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Decorative element */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
