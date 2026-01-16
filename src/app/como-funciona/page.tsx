import ComoFuncionaClient from './ComoFuncionaClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Como funciona — Wynx | Gestão Inteligente de Estoque',
  description: 'Veja passo-a-passo como o Wynx ajuda a gerenciar estoque, automatizar auditorias e integrar sua operação.',
  keywords: ['como funciona wynx', 'gestão estoque', 'auditoria automática', 'Wynx demo', 'integração ERP', 'controle de inventário'],
  openGraph: {
    title: 'Como funciona — Wynx | Gestão Inteligente',
    description: 'Descubra como o Wynx transforma sua operação em 4 passos simples',
    type: 'website',
  },
};

export default function ComoFuncionaPage() {
  return <ComoFuncionaClient />;
}
