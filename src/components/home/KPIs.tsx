'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useAppContext } from '@/components/Providers'

const kpis = [
  { value: 30, suffix: '%', label: 'Redução em rupturas', prefix: '-' },
  { value: 12, suffix: '%', label: 'Aumento em conversão A/B', prefix: '+' },
  { value: 2, suffix: 'h/dia', label: 'Tempo economizado', prefix: '' },
  { value: 95, suffix: '%', label: 'Acurácia de inventário', prefix: '' },
]

function AnimatedNumber({ value, duration = 2000, prefix = '', suffix = '' }: { value: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const { reduceMotion } = useAppContext()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && !reduceMotion) {
      let start = 0
      const end = value
      const increment = end / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(timer)
    } else if (isInView) {
      setCount(value)
    }
  }, [isInView, value, duration, reduceMotion])

  return (
    <span ref={ref} className="font-display font-black text-5xl md:text-6xl">
      {prefix}{count}{suffix}
    </span>
  )
}

export default function KPIs() {
  const { reduceMotion } = useAppContext()

  return (
    <section className="section-padding bg-black text-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent-1 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-2 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Resultados que <span className="text-gradient">falam</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Clientes WYNX relatam melhorias significativas em operação e vendas
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {kpis.map((kpi, index) => (
            <motion.div
              key={kpi.label}
              className="text-center"
              initial={reduceMotion ? {} : { opacity: 0, scale: 0.8 }}
              whileInView={reduceMotion ? {} : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-accent-1 mb-2">
                <AnimatedNumber {...kpi} />
              </div>
              <p className="text-sm md:text-base text-white/80 font-medium">
                {kpi.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
