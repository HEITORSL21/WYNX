'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Award, Users, Download, FileText, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

const PressKit: React.FC = () => {
  const pressItems = [
    {
      id: '1',
      title: 'Wynx: Startup escolar que virou solução para gestão de estoques',
      source: 'Tech News Brasil',
      date: 'Março 2024',
      excerpt: 'Conheça a história da startup criada por três estudantes de 16 anos...',
      link: '#'
    },
    {
      id: '2',
      title: 'Jovens empreendedores transformam projeto escolar em negócio real',
      source: 'Empreendedorismo Digital',
      date: 'Fevereiro 2024',
      excerpt: 'A Wynx prova que idade não é limite para inovação tecnológica...',
      link: '#'
    },
    {
      id: '3',
      title: 'Premiada em competição de startups estudantis',
      source: 'Startup School',
      date: 'Janeiro 2024',
      excerpt: 'Projeto ganha reconhecimento por inovação e impacto social...',
      link: '#'
    }
  ];

  const assets = [
    { name: 'Logotipo Wynx (PNG)', icon: <ImageIcon className="w-5 h-5" />, size: '2.4 MB' },
    { name: 'Logotipo Wynx (SVG)', icon: <ImageIcon className="w-5 h-5" />, size: '1.1 MB' },
    { name: 'Brand Guidelines', icon: <FileText className="w-5 h-5" />, size: '5.7 MB' },
    { name: 'Fotos da Equipe', icon: <Users className="w-5 h-5" />, size: '12.3 MB' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-1/10 to-accent-2/10 rounded-full text-accent-1 text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            Na Mídia & Reconhecimentos
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Reconhecimento</span> e Mídia
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veja o que estão falando sobre nossa jornada e acesse materiais para imprensa.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Notícias */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Newspaper className="w-6 h-6 text-accent-1" />
              Na Mídia
            </h3>
            
            <div className="space-y-6">
              {pressItems.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="group"
                >
                  <Link
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-6 rounded-2xl border border-gray-200 hover:border-accent-1 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 group-hover:text-gradient transition-colors duration-300">
                          {item.title}
                        </h4>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="font-medium">{item.source}</span>
                          <span>•</span>
                          <span>{item.date}</span>
                        </div>
                      </div>
                      <div className="text-accent-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        →
                      </div>
                    </div>
                    <p className="text-gray-700">
                      {item.excerpt}
                    </p>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Press Kit */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Download className="w-6 h-6 text-accent-1" />
              Press Kit
            </h3>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200"
            >
              <p className="text-gray-700 mb-8">
                Materiais oficiais para imprensa, parceiros e eventos. Inclui logotipos, 
                diretrizes de marca e informações sobre a empresa.
              </p>
              
              <div className="space-y-4 mb-8">
                {assets.map((asset, index) => (
                  <motion.div
                    key={asset.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-accent-1 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-accent-1">
                        {asset.icon}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{asset.name}</div>
                        <div className="text-sm text-gray-600">{asset.size}</div>
                      </div>
                    </div>
                    <button className="text-accent-1 hover:text-accent-2 font-medium text-sm">
                      Download
                    </button>
                  </motion.div>
                ))}
              </div>
              
              <div className="pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">
                  Para solicitações de imprensa ou entrevistas:
                </p>
                <Link
                  href="/contato?subject=imprensa"
                  className="inline-flex items-center gap-2 text-accent-1 hover:text-accent-2 font-medium"
                >
                  Entre em contato com nossa equipe de comunicação →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PressKit;
