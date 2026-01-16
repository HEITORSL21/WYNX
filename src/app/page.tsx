import Hero from '@/components/home/Hero'
import Problems from '@/components/home/Problems'
import Solutions from '@/components/home/Solutions'
import KPIs from '@/components/home/KPIs'
import Testimonials from '@/components/home/Testimonials'
import CTA from '@/components/home/CTA'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WYNX — Estoque que vende',
  description: 'Controle em tempo real. Descrições que convertem. Menos ruptura, mais venda.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Solutions />
      <KPIs />
      <Testimonials />
      <CTA />
    </>
  )
}
