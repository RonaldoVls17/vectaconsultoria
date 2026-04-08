import React from 'react';
import { motion } from 'framer-motion';
import { Bling } from '../vecta/BlingText';

const milestones = [
  {
    title: 'Origem',
    text: <>Fundada por Ederson Celestrino e Ronaldo Souza, a VECTA nasceu da percepção de que a maioria dos e-commerces subutiliza o <Bling /> — um sistema robusto que, mal configurado, vira gargalo em vez de alavanca.</>,
  },
  {
    title: 'Foco',
    text: 'Percebemos que o mercado precisava de especialistas de verdade: não consultores generalistas, mas profissionais que dominam a plataforma e entendem a operação logística de ponta a ponta.',
  },
  {
    title: 'Missão',
    text: 'Hoje somos parceiros estratégicos de e-commerces que querem crescer sem contratar mais gente para fazer o mesmo trabalho manual.',
  },
];

export default function HistorySection() {
  return (
    <section className="py-20 md:py-28 bg-vecta-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-vecta-dark mb-14 text-center"
        >
          Nossa história
        </motion.h2>

        <div className="relative pl-8 md:pl-12">
          <div className="absolute left-[15px] md:left-[23px] top-0 bottom-0 w-px border-l-2 border-dashed border-vecta-blue/30" />

          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <div className="absolute -left-8 md:-left-12 top-1 w-6 h-6 md:w-8 md:h-8 rounded-full bg-vecta-blue text-white flex items-center justify-center text-xs font-bold shadow-lg shadow-vecta-blue/20">
                {i + 1}
              </div>
              <div className="pl-4">
                <h3 className="text-lg md:text-xl font-bold text-vecta-dark mb-2">{m.title}</h3>
                <p className="text-vecta-text text-sm md:text-base leading-relaxed">{m.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}