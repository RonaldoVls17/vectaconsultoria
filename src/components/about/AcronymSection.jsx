import React from 'react';
import { motion } from 'framer-motion';

const letters = [
  { letter: 'V', word: 'Vínculos' },
  { letter: 'E', word: 'Estratégia' },
  { letter: 'C', word: 'Conectividade' },
  { letter: 'T', word: 'Tecnologia' },
  { letter: 'A', word: 'Automação' },
];

export default function AcronymSection() {
  return (
    <section className="py-20 md:py-28 bg-vecta-bg">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 md:space-y-6 mb-10">
          {letters.map((item, i) => (
            <motion.div
              key={item.letter}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 md:gap-6"
            >
              <span
                className="text-5xl md:text-7xl font-extrabold leading-none"
                style={{ color: '#0284C7', minWidth: '60px' }}
              >
                {item.letter}
              </span>
              <span className="text-vecta-red text-2xl md:text-3xl font-bold">·</span>
              <span className="text-xl md:text-2xl font-semibold text-vecta-dark">
                {item.word}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-vecta-text text-base leading-relaxed"
        >
          <strong>VECTA:</strong> Vínculos, Estratégia, Conectividade, Tecnologia e Automação.
        </motion.p>
      </div>
    </section>
  );
}