import Link from 'next/link';
import { HelpCircle } from 'lucide-react';

const DocsCTA = () => {
  return (
    <section className="py-12 border-t border-gray-200 mt-12">
      <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-accent-1/10 to-accent-2/10 flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-accent-1" />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Não encontrou o que procura?
          </h3>
          
          <p className="text-gray-600 mb-8">
            Nossa equipe de suporte está pronta para ajudar com dúvidas específicas, 
            problemas técnicos ou solicitações especiais.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contato"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-accent-1 to-accent-2 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Entrar em contato com o suporte
            </Link>
            
            <Link
              href="/faq"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-gray-400 transition-colors"
            >
              Ver FAQ completo
            </Link>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Tempo médio de resposta: <span className="font-medium">15 minutos</span> • 
              Disponível: <span className="font-medium">Seg-Sex, 9h-18h</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocsCTA;
