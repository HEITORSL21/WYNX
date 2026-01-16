import ContatoClient from './ContatoClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contato — Wynx',
  description: 'Fale com o suporte do Wynx — demo, vendas e suporte técnico.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContatoPage() {
  return <ContatoClient />;
}
