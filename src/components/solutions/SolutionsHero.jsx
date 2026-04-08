import React from 'react';
import { motion } from 'framer-motion';
import GhostChevrons from '../vecta/GhostChevrons';

export default function SolutionsHero() {
  return (
    <section className="relative bg-vecta-dark overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
      <GhostChevrons size={400} className="right-[-60px] top-[10%]" opacity={0.05} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block text-xs font-semibold uppercase tracking-widest text-vecta-muted bg-vecta-slate border border-vecta-text/20 px-4 py-2 rounded-full mb-6"
        >
          O que entregamos
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-4"
          style={{ letterSpacing: '-0.02em' }}
        >
          Soluções que nascem do problema, não do catálogo
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-vecta-muted text-base md:text-lg max-w-xl"
        >
          Não vendemos pacotes. Entendemos seu processo e construímos a solução certa para o seu contexto — independente da plataforma.
        </motion.p>
      </div>
    </section>
  );
}