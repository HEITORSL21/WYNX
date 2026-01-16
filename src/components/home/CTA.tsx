'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useAppContext } from '@/components/Providers'

export default function CTA() {
  const { reduceMotion } = useAppContext()

  return (
    <section className="section-padding bg-gradient-hero relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-accent-1/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-accent-2/20 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={reduceMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-black text-black mb-6">
            Pronto para transformar<br />
            <span className="text-gradient">estoque em venda?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-black/80 mb-8">
            Teste WYNX grátis por 14 dias. Sem cartão de crédito.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/demo"
              className="btn-primary text-lg px-10 py-5 animate-pulse-glow"
            >
              Começar teste grátis
            </Link>
            <Link
              href="/contato"
              className="btn-secondary text-lg px-10 py-5"
            >
              Falar com vendas
            </Link>
          </div>

          <p className="mt-8 text-sm text-black/60">
            ✓ Setup em 5 minutos &nbsp;·&nbsp; ✓ Suporte em português &nbsp;·&nbsp; ✓ Cancele quando quiser
          </p>
        </motion.div>
      </div>
    </section>
  )
}
