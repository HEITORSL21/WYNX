import Link from 'next/link';
import { ChevronRight, FileText, Zap, Settings, Shield, HelpCircle, Users, Database, BarChart } from 'lucide-react';

interface SubItem {
  id: string;
  label: string;
  href: string;
}

interface SidebarItem {
  id: string;
  label: string;
  href: string;
  subItems?: SubItem[];
  badge?: 'soon' | 'new';
}

interface DocsSidebarProps {
  items: SidebarItem[];
}

const getIcon = (label: string) => {
  switch (label.toLowerCase()) {
    case 'introdução':
      return <FileText className="w-4 h-4" />;
    case 'primeiros passos':
      return <Zap className="w-4 h-4" />;
    case 'como funciona':
      return <Settings className="w-4 h-4" />;
    case 'funcionalidades':
      return <BarChart className="w-4 h-4" />;
    case 'gestão de equipes':
      return <Users className="w-4 h-4" />;
    case 'integrações':
    case 'api':
      return <Database className="w-4 h-4" />;
    case 'segurança & lgpd':
      return <Shield className="w-4 h-4" />;
    case 'faq':
    case 'suporte':
      return <HelpCircle className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
};

const DocsSidebar: React.FC<DocsSidebarProps> = ({ items }) => {
  return (
    <nav className="text-sm">
      <div className="mb-8">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Documentação
        </h2>
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="flex items-center justify-between py-2 px-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 group-hover:text-gray-600">
                    {getIcon(item.label)}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge === 'soon' && (
                  <span className="text-xs font-medium px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-full">
                    Em breve
                  </span>
                )}
              </Link>
              
              {item.subItems && (
                <ul className="ml-9 mt-1 space-y-1 border-l border-gray-200 pl-4">
                  {item.subItems.map((subItem) => (
                    <li key={subItem.id}>
                      <Link
                        href={subItem.href}
                        className="block py-1.5 text-gray-600 hover:text-gray-900 hover:underline transition-colors text-sm"
                      >
                        {subItem.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Help Section */}
      <div className="pt-6 border-t border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Precisa de ajuda?
        </h3>
        <div className="space-y-3">
          <Link
            href="/contato"
            className="flex items-center gap-3 p-3 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <span className="text-blue-600">💬</span>
            </div>
            <div>
              <div className="font-medium">Suporte por chat</div>
              <div className="text-xs text-gray-500">Resposta em minutos</div>
            </div>
          </Link>
          
          <Link
            href="/faq"
            className="flex items-center gap-3 p-3 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
              <span className="text-green-600">❓</span>
            </div>
            <div>
              <div className="font-medium">Perguntas frequentes</div>
              <div className="text-xs text-gray-500">Respostas rápidas</div>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default DocsSidebar;
