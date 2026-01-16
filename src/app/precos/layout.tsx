import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Preços e Planos | Wynx - Transformação Digital para Operações',
  description: 'Planos transparentes para todos os tamanhos de operação. Teste grátis por 14 dias. Dashboard inteligente, auditorias automáticas, relatórios em tempo real.',
  keywords: ['preços Wynx', 'planos operacionais', 'dashboard inteligente', 'auditoria automática', 'transformação digital', 'teste grátis'],
  openGraph: {
    title: 'Preços e Planos | Wynx',
    description: 'Planos transparentes para todos os tamanhos de operação',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preços e Planos | Wynx',
    description: 'Planos transparentes para todos os tamanhos de operação',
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

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
