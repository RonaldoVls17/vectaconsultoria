import React from 'react';
import { motion } from 'framer-motion';

const cards = [
  {
    title: 'Missão',
    borderColor: '#0284C7',
    text: 'Transformar operações complexas em fluxos inteligentes, conectando sistemas e automatizando processos com tecnologia e conhecimento avançado — independente da plataforma, independente do porte.',
  },
  {
    title: 'Visão',
    borderColor: '#E11D48',
    text: 'Ser referência nacional em consultoria de integração e automação, reconhecida pela profundidade técnica, pela agilidade na entrega e pelo impacto real nos negócios dos clientes.',
  },
  {
    title: 'Valores',
    borderColor: '#0F172A',
    text: 'Rigor técnico · Agilidade · Honestidade intelectual · Foco em resultado · Parceria genuína',
  },
];

export default function MissionVisionValues() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-vecta-border overflow-hidden"
            >
              <div className="h-1" style={{ backgroundColor: card.borderColor }} />
              <div className="p-6 md:p-8">
                <h3 className="text-lg font-bold text-vecta-dark mb-3">{card.title}</h3>
                <p className="text-vecta-text text-sm leading-relaxed">{card.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}