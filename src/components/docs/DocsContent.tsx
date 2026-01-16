import Link from 'next/link';

const DocsContent = () => {
  return (
    <article className="prose prose-lg max-w-none">
      {/* Introduction Section */}
      <section id="introduction" className="scroll-mt-24">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Bem-vindo à Documentação do Wynx
          </h1>
          
          <p className="text-lg text-gray-700 mb-8">
            Esta documentação é o ponto central para entender, implementar e maximizar 
            o uso da plataforma Wynx. Aqui você encontrará guias técnicos, tutoriais, 
            referências de API e melhores práticas.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="font-bold text-gray-900 mb-2">Comece em 5 minutos</h3>
              <p className="text-gray-700 text-sm">
                Configuração inicial rápida e onboarding simplificado
              </p>
            </div>
            
            <div className="bg-purple-50 border border-purple-100 rounded-xl p-6">
              <div className="text-2xl mb-3">📘</div>
              <h3 className="font-bold text-gray-900 mb-2">Guias completos</h3>
              <p className="text-gray-700 text-sm">
                Tutoriais passo a passo para todas as funcionalidades
              </p>
            </div>
            
            <div className="bg-green-50 border border-green-100 rounded-xl p-6">
              <div className="text-2xl mb-3">🔌</div>
              <h3 className="font-bold text-gray-900 mb-2">Integrações poderosas</h3>
              <p className="text-gray-700 text-sm">
                Conecte com ERP, WMS, e-commerce e marketplaces
              </p>
            </div>
            
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-6">
              <div className="text-2xl mb-3">🛡️</div>
              <h3 className="font-bold text-gray-900 mb-2">Segurança em primeiro lugar</h3>
              <p className="text-gray-700 text-sm">
                Conformidade com LGPD e padrões internacionais
              </p>
            </div>
          </div>
        </div>

        {/* Getting Started Preview */}
        <div id="getting-started" className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Primeiros Passos</h2>
          
          <div className="bg-gray-50 rounded-xl p-8 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Configuração inicial em 3 passos</h3>
            
            <ol className="space-y-8">
              <li className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-accent-1 to-accent-2 flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Crie sua conta</h4>
                  <p className="text-gray-700">
                    Acesse <Link href="/trial" className="text-accent-1 hover:underline font-medium">wynx.com/trial</Link> e 
                    comece seu teste gratuito de 14 dias. Não é necessário cartão de crédito.
                  </p>
                </div>
              </li>
              
              <li className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-accent-1 to-accent-2 flex items-center justify-center text-white font-bold text-lg">
                  2
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Configure seu inventário</h4>
                  <p className="text-gray-700">
                    Importe seus produtos, defina categorias e configure regras de estoque em minutos.
                  </p>
                </div>
              </li>
              
              <li className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-accent-1 to-accent-2 flex items-center justify-center text-white font-bold text-lg">
                  3
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Convide sua equipe</h4>
                  <p className="text-gray-700">
                    Adicione colaboradores, defina permissões e comece a colaborar imediatamente.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>

        {/* Features Preview */}
        <div id="features" className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Funcionalidades Principais</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <span className="text-blue-600">📦</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Gestão de Inventário</h3>
              <p className="text-gray-700 text-sm">
                Controle completo de estoque com tracking em tempo real e alertas automáticos.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                <span className="text-purple-600">👥</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Gestão de Equipes</h3>
              <p className="text-gray-700 text-sm">
                Permissões granulares, workflows colaborativos e controle de acesso.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                <span className="text-green-600">🔍</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Auditorias Automatizadas</h3>
              <p className="text-gray-700 text-sm">
                Auditorias programadas com relatórios detalhados e correções sugeridas.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                <span className="text-orange-600">📊</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Relatórios & Analytics</h3>
              <p className="text-gray-700 text-sm">
                Dashboards em tempo real com insights preditivos e métricas chave.
              </p>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default DocsContent;
