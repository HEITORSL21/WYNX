// src/app/funcionalidades/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Funcionalidades — Wynx | Gestão Inteligente de Operações',
  description: 'Descubra todas as funcionalidades do Wynx: dashboard inteligente, auditorias automáticas, gestão de equipe, integrações e mais. Transforme sua operação com nossa plataforma completa.',
  keywords: ['funcionalidades Wynx', 'gestão operacional', 'auditoria automática', 'dashboard inteligente', 'integrações'],
  openGraph: {
    title: 'Funcionalidades — Wynx | Gestão Inteligente de Operações',
    description: 'Descubra todas as funcionalidades do Wynx para transformar sua operação',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Funcionalidades — Wynx',
    description: 'Descubra todas as funcionalidades do Wynx',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
