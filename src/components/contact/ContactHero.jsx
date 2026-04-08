import React from 'react';
import { motion } from 'framer-motion';
import GhostChevrons from '../vecta/GhostChevrons';

export default function ContactHero() {
  return (
    <section className="relative bg-vecta-dark overflow-hidden pt-28 md:pt-36 pb-12 md:pb-16">
      <GhostChevrons size={350} className="right-[-50px] top-[10%]" opacity={0.05} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-4"
          style={{ letterSpacing: '-0.02em' }}
        >
          Vamos resolver juntos.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-vecta-muted text-base md:text-lg max-w-xl"
        >
          Conte o problema. A solução a gente descobre.
        </motion.p>
      </div>
    </section>
  );
}