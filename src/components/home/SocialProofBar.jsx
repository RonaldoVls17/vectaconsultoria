import React from 'react';
import { motion } from 'framer-motion';

const metrics = [
  { value: '+40', label: 'automações entregues' },
  { value: '0', label: 'furos de estoque pós-implementação' },
  { value: '2h', label: 'tempo máximo de suporte' },
];

export default function SocialProofBar() {
  return (
    <section className="bg-vecta-slate">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12"
        >
          {metrics.map((m, i) => (
            <div key={i} className="flex items-center gap-2 text-center md:text-left">
              <span className="text-white font-extrabold text-xl md:text-2xl">{m.value}</span>
              <span className="text-vecta-muted text-sm">{m.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}