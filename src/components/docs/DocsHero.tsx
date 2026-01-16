import { Search } from 'lucide-react';

const DocsHero = () => {
  return (
    <section className="bg-white border-b border-gray-200">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="max-w-3xl">
          <div className="mb-2">
            <span className="text-sm font-medium text-accent-1 px-3 py-1 rounded-full bg-accent-1/10">
              Documentação
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
            Centro de <span className="bg-gradient-to-r from-accent-1 to-accent-2 bg-clip-text text-transparent">Conhecimento</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10">
            Tudo o que você precisa para começar, integrar e escalar com o Wynx.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Buscar na documentação..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-1 focus:border-transparent outline-none text-gray-900 placeholder-gray-500"
                aria-label="Buscar na documentação"
              />
            </div>
            <div className="mt-3 text-sm text-gray-500">
              Experimente: <span className="font-medium text-gray-700">"integração"</span>, <span className="font-medium text-gray-700">"primeiros passos"</span>, <span className="font-medium text-gray-700">"API"</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocsHero;
