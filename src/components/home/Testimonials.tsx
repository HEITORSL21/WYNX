'use client'

import { motion } from 'framer-motion'
import { useAppContext } from '@/components/Providers'

const testimonials = [
  {
    name: 'Ana Paula Silva',
    role: 'Gerente de Operações',
    company: 'Boutique Charm',
    content: 'WYNX reduziu nossas rupturas em 40% no primeiro trimestre. O scan e os alertas automáticos são game changers.',
    avatar: '👩‍💼',
  },
  {
    name: 'Roberto Mendes',
    role: 'CEO',
    company: 'TechStore',
    content: 'A AI de descrições dobrou nosso tempo de cadastro. Os testes A/B provaram que vendemos 15% a mais com as variações certas.',
    avatar: '👨‍💼',
  },
  {
    name: 'Carla Rodrigues',
    role: 'Analista de E-commerce',
    company: 'ModaViva',
    content: 'Modo offline salvou nossas vendas durante uma falha de internet. Tudo sincronizou perfeitamente depois.',
    avatar: '👩‍💻',
  },
]

export default function Testimonials() {
  const { reduceMotion } = useAppContext()

  return (
    <section className="section-padding bg-gradient-to-b from-white via-purple-100/30 to-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-4">
            Quem usa <span className="text-gradient">aprova</span>
          </h2>
          <p className="text-xl text-black/70 max-w-2xl mx-auto">
            Varejistas e e-commerces que transformaram operação em venda
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="card-hover bg-white p-8"
              initial={reduceMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-black/80 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-black">{testimonial.name}</p>
                  <p className="text-sm text-black/60">{testimonial.role}</p>
                  <p className="text-sm text-accent-1">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
