import React from 'react';
import { motion } from 'framer-motion';
import { VectaChevrons } from '../vecta/VectaLogo';
import GhostChevrons from '../vecta/GhostChevrons';

const cards = [
  {
    title: 'Agnósticos de plataforma',
    text: 'Não somos revendedores de software nem parceiros exclusivos de nenhum ERP. Escolhemos a solução certa para o problema, não o contrário.',
  },
  {
    title: 'Processo antes de tecnologia',
    text: 'Automatizar um processo ruim gera resultados ruins mais rápido. Primeiro entendemos, depois implementamos.',
  },
  {
    title: 'Resultado mensurável',
    text: 'Cada projeto tem métricas claras definidas antes de começar. Sabemos exatamente o que vamos entregar.',
  },
  {
    title: 'Especialistas que resolvem rápido',
    text: 'Sem burocracia de grande consultoria. Diagnóstico ágil, proposta direta, implementação focada.',
  },
];

export default function WhyVectaSection() {
  return (
    <section className="relative py-20 md:py-28 bg-vecta-dark overflow-hidden">
      <GhostChevrons size={400} className="right-[-60px] top-[10%]" opacity={0.04} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-14 text-center"
        >
          O que nos diferencia
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-vecta-slate rounded-xl p-6 md:p-8"
            >
              <div className="flex items-start gap-4">
                <VectaChevrons variant="full" size={24} className="mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-vecta-muted text-sm leading-relaxed">{card.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}