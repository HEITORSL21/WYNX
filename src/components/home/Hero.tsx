'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useAppContext } from '@/components/Providers'
import ParticlesBackground from '@/components/ParticlesBackground'
import AnimatedLogo from '@/components/AnimatedLogo'

export default function Hero() {
  const { reduceMotion } = useAppContext()

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Partículas animadas */}
      {!reduceMotion && <ParticlesBackground />}
      
      <div className="relative z-10 container-custom px-4 md:px-8 py-32 text-center">
        {/* Logo animado */}
        <motion.div
          className="flex justify-center mb-8"
          initial={reduceMotion ? {} : { scale: 0, rotate: -180 }}
          animate={reduceMotion ? {} : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <AnimatedLogo className="w-24 h-24 md:w-32 md:h-32" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-black mb-6"
          {...(reduceMotion ? {} : fadeInUp)}
        >
          <span className="text-gradient">WYNX</span>
          <br />
          Estoque que vende
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-xl md:text-2xl lg:text-3xl text-black/80 mb-4 max-w-3xl mx-auto"
          {...(reduceMotion ? {} : { ...fadeInUp, transition: { delay: 0.2, duration: 0.6 } })}
        >
          Controle em tempo real. Descrições que convertem.
        </motion.p>
        
        <motion.p
          className="text-lg md:text-xl text-black/70 mb-12 max-w-2xl mx-auto"
          {...(reduceMotion ? {} : { ...fadeInUp, transition: { delay: 0.3, duration: 0.6 } })}
        >
          Menos ruptura, mais venda.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          {...(reduceMotion ? {} : { ...fadeInUp, transition: { delay: 0.4, duration: 0.6 } })}
        >
          <Link
            href="/demo"
            className="btn-primary text-lg px-8 py-4 animate-pulse-glow"
          >
            Testar grátis
          </Link>
          <Link
            href="/funcionalidades"
            className="btn-secondary text-lg px-8 py-4"
          >
            Ver funcionalidades
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={reduceMotion ? {} : { opacity: 0, y: -10 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={reduceMotion ? {} : { delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        >
          <div className="text-black/50 text-sm flex flex-col items-center gap-2">
            <span>Role para explorar</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-5" />
    </section>
  )
}
