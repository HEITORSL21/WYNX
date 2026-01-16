'use client'

import { motion } from 'framer-motion'
import { useAppContext } from '@/components/Providers'

const problems = [
  {
    title: 'Ruptura & Sobreestoque',
    description: 'Falta de controle em tempo real leva a perdas de venda por ruptura ou capital travado em excesso de estoque.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    color: 'from-pink-200 to-pink-100',
  },
  {
    title: 'Bloqueio Criativo',
    description: 'Escrever descrições que vendem é difícil e consome tempo. Fichas pobres = menos conversão.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
    color: 'from-purple-200 to-purple-100',
  },
]

export default function Problems() {
  const { reduceMotion } = useAppContext()

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-4">
            Os problemas que <span className="text-gradient">resolvemos</span>
          </h2>
          <p className="text-xl text-black/70 max-w-2xl mx-auto">
            Varejo e e-commerce enfrentam desafios diários que custam caro
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className={`card-hover bg-gradient-to-br ${problem.color} p-8`}
              initial={reduceMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={reduceMotion ? {} : { scale: 1.03, y: -5 }}
            >
              <div className="text-accent-1 mb-4">
                {problem.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-black mb-3">
                {problem.title}
              </h3>
              <p className="text-black/80 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
