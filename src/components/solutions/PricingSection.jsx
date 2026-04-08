import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const plans = [
  {
    name: 'Diagnóstico',
    price: 'Gratuito',
    featured: false,
    includes: [
      'Reunião de 1h',
      'Análise inicial da operação',
      'Relatório de oportunidades',
      'Sem compromisso',
    ],
    cta: 'Agendar agora',
  },
  {
    name: 'Implementação',
    price: 'Sob consulta',
    featured: true,
    includes: [
      'Diagnóstico completo',
      'Desenvolvimento da automação',
      'Testes e implantação',
      'Treinamento da equipe',
      '30 dias de suporte incluso',
    ],
    cta: 'Solicitar proposta',
  },
  {
    name: 'Suporte Contínuo',
    price: 'Mensalidade',
    featured: false,
    includes: [
      'Monitoramento das automações',
      'Ajustes e melhorias',
      'Suporte técnico em até 2h',
      'Relatório mensal de performance',
    ],
    cta: 'Falar com a equipe',
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-vecta-dark mb-4">Nossos planos</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-xl p-6 md:p-8 ${
                plan.featured
                  ? 'border-2 border-vecta-blue shadow-lg shadow-vecta-blue/10'
                  : 'border border-vecta-border shadow-sm'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold uppercase tracking-wider text-white bg-vecta-blue px-4 py-1 rounded-full">
                  Mais escolhido
                </span>
              )}

              <h3 className="text-xl font-bold text-vecta-dark mb-2">{plan.name}</h3>
              <p className="text-2xl md:text-3xl font-extrabold text-vecta-dark mb-6">{plan.price}</p>

              <ul className="space-y-3 mb-8">
                {plan.includes.map((item, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-vecta-blue mt-0.5 flex-shrink-0" />
                    <span className="text-vecta-text text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contato"
                className={`w-full inline-flex items-center justify-center gap-2 font-semibold px-5 py-3 rounded-lg transition-colors text-sm ${
                  plan.featured
                    ? 'shimmer-btn bg-vecta-red text-white hover:bg-vecta-red/90'
                    : 'border border-vecta-border text-vecta-dark hover:bg-vecta-bg'
                }`}
                aria-label={plan.cta}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}