import type { Metadata } from 'next';
import DocsHero from '@/components/docs/DocsHero';
import DocsSidebar from '@/components/docs/DocsSidebar';
import DocsContent from '@/components/docs/DocsContent';
import QuickAccessCards from '@/components/docs/QuickAccessCards';
import DocsCTA from '@/components/docs/DocsCTA';

export const metadata: Metadata = {
  title: 'Docs — Wynx | Documentação Oficial',
  description: 'Documentação oficial do Wynx. Guias, tutoriais, integrações, API e onboarding para usar a plataforma de forma eficiente.',
  keywords: ['documentação Wynx', 'docs SaaS', 'integração Wynx', 'API Wynx', 'ajuda Wynx', 'tutoriais Wynx', 'onboarding Wynx'],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Docs — Wynx | Documentação Oficial',
    description: 'Documentação oficial do Wynx. Guias, tutoriais, integrações, API e onboarding.',
    type: 'website',
  },
};

// Sidebar
const sidebarItems = [
  { id: 'introduction', label: 'Introdução', href: '#introduction' },
  { id: 'getting-started', label: 'Primeiros Passos', href: '#getting-started' },
  { id: 'how-it-works', label: 'Como Funciona', href: '#how-it-works' },
  { 
    id: 'features', 
    label: 'Funcionalidades', 
    href: '#features',
    subItems: [
      { id: 'inventory-management', label: 'Gestão de Inventário', href: '#inventory-management' },
      { id: 'team-management', label: 'Gestão de Equipes', href: '#team-management' },
      { id: 'automated-audits', label: 'Auditorias Automatizadas', href: '#automated-audits' },
      { id: 'reporting', label: 'Relatórios & Analytics', href: '#reporting' },
    ]
  },
  { id: 'integrations', label: 'Integrações', href: '#integrations' },
  { id: 'api', label: 'API (em breve)', href: '#api', badge: "new" as const },
  { id: 'security', label: 'Segurança & LGPD', href: '#security' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'support', label: 'Suporte', href: '#support' },
];

// Cards de Acesso Rápido
const quickAccessCards: Array<{ title: string; description: string; href: string; icon: string; color: "blue" | "purple" | "green" | "orange" }> = [
  {
    title: 'Começar agora',
    description: 'Configuração inicial em 5 minutos',
    href: '/docs/getting-started',
    icon: '🚀',
    color: 'blue'
  },
  {
    title: 'Ver funcionalidades',
    description: 'Explore todas as ferramentas disponíveis',
    href: '/docs/features',
    icon: '🔧',
    color: 'purple'
  },
  {
    title: 'Como funciona',
    description: 'Entenda a arquitetura e fluxos',
    href: '/docs/how-it-works',
    icon: '📘',
    color: 'green'
  },
  {
    title: 'Falar com suporte',
    description: 'Tire dúvidas com nossa equipe',
    href: '/contato',
    icon: '💬',
    color: 'orange'
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <DocsHero />
      
      <div className="relative">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24 pt-8">
                <DocsSidebar items={sidebarItems} />
              </div>
            </aside>
            
            {/* Conteúdo principal */}
            <div className="lg:col-span-3">
              <div className="max-w-3xl mx-auto pt-8 pb-16">
                <DocsContent />
                
                {/* Cards de acesso rápido */}
                <section className="mt-12 mb-16">
                  <h2 className="text-2xl font-bold text-gray-900 mb-8">Acesso Rápido</h2>
                  <QuickAccessCards cards={quickAccessCards} />
                </section>
                
                {/* Call to Action */}
                <DocsCTA />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
