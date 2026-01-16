import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Card {
  title: string;
  description: string;
  href: string;
  icon: string;
  color: 'blue' | 'purple' | 'green' | 'orange';
}

interface QuickAccessCardsProps {
  cards: Card[];
}

const colorClasses = {
  blue: 'from-blue-50 to-blue-100 border-blue-200 text-blue-800',
  purple: 'from-purple-50 to-purple-100 border-purple-200 text-purple-800',
  green: 'from-green-50 to-green-100 border-green-200 text-green-800',
  orange: 'from-orange-50 to-orange-100 border-orange-200 text-orange-800',
};

const hoverColorClasses = {
  blue: 'hover:from-blue-100 hover:to-blue-200 hover:border-blue-300',
  purple: 'hover:from-purple-100 hover:to-purple-200 hover:border-purple-300',
  green: 'hover:from-green-100 hover:to-green-200 hover:border-green-300',
  orange: 'hover:from-orange-100 hover:to-orange-200 hover:border-orange-300',
};

const QuickAccessCards: React.FC<QuickAccessCardsProps> = ({ cards }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {cards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className={`
            group bg-gradient-to-br border rounded-2xl p-6 transition-all duration-300
            ${colorClasses[card.color]}
            ${hoverColorClasses[card.color]}
            hover:shadow-lg hover:-translate-y-1
          `}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-2xl mb-3">{card.icon}</div>
              <h3 className="font-bold text-lg mb-2">{card.title}</h3>
              <p className="text-sm opacity-80">{card.description}</p>
            </div>
            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300" />
          </div>
          
          <div className="mt-6 flex items-center text-sm font-medium">
            <span className="group-hover:underline">Acessar</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default QuickAccessCards;
