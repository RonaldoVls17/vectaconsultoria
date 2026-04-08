import React from 'react';
import { motion } from 'framer-motion';
import { Bling } from '../vecta/BlingText';
import { Unplug, TrendingUp, PackageSearch, Zap } from 'lucide-react';

const cards = [
  {
    icon: Unplug,
    iconColor: '#E11D48',
    borderColor: '#E11D48',
    title: 'Seus sistemas não conversam',
    text: 'Informações são redigitadas entre plataformas, planilhas viram ponte entre ERPs e os erros se acumulam silenciosamente até virarem crise.',
    tag: 'Solução: integração via API entre qualquer sistema',
  },
  {
    icon: TrendingUp,
    iconColor: '#0284C7',
    borderColor: '#0284C7',
    title: 'O volume cresce, a operação trava',
    text: 'Você contrata mais gente para fazer o mesmo trabalho manual. O problema não é pessoal — é processo. E processo se resolve com automação.',
    tag: 'Solução: mapeamento e automação de processos operacionais',
  },
  {
    icon: PackageSearch,
    iconColor: '#0F172A',
    borderColor: '#0F172A',
    title: 'O sistema diz uma coisa, o físico diz outra',
    text: 'Conferências manuais são lentas, imprecisas e impossíveis de escalar. Cada divergência é tempo perdido e decisão errada.',
    tag: 'Solução: conferência automatizada por localização',
  },
  {
    icon: Zap,
    iconColor: '#7C3AED',
    borderColor: '#7C3AED',
    title: 'Expedição que depende de clique a clique',
    text: 'Separação manual, impressão pedido a pedido, status atualizado à mão. Um gargalo no meio do fluxo paralisa tudo que vem depois.',
    tag: 'Solução: automação de impressão e fluxo de separação',
  },
];

export default function PainPointsSection() {
  return (
    <section className="py-20 md:py-28 bg-vecta-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-vecta-dark mb-4">
            Sua operação tem algum desses problemas?
          </h2>
          <p className="text-vecta-text text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Esses são os problemas que encontramos em operações de qualquer porte — independente do sistema que usam.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <div className="h-1" style={{ backgroundColor: card.borderColor }} />
                <div className="p-6 md:p-8">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${card.iconColor}10` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: card.iconColor }} />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-vecta-dark mb-3">{card.title}</h3>
                  <p className="text-vecta-text text-sm leading-relaxed mb-5">{card.text}</p>
                  <div className="text-xs font-semibold text-vecta-blue bg-vecta-blue/5 px-3 py-2 rounded-md">
                    {card.tag}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}