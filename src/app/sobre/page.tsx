import SobreClient from './SobreClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre a Wynx — Nossa História, Missão e Equipe',
  description: 'Conheça a Wynx: uma startup nascida de um projeto escolar que se tornou uma solução real para gestão de estoques. Conheça nossa história, valores e a equipe jovem por trás da inovação.',
  keywords: ['Wynx', 'sobre Wynx', 'história Wynx', 'equipe Wynx', 'gestão de estoque', 'startup', 'projeto integrador', 'Heitor Lima', 'Enzo Vitor Leal', 'Lara Yasmin Luz'],
  openGraph: {
    title: 'Sobre a Wynx — Transformando Ideias Escolares em Soluções Reais',
    description: 'De projeto de escola a startup: conheça a jornada da Wynx e a equipe jovem que está revolucionando a gestão de estoques.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SobrePage() {
  return <SobreClient />;
}
