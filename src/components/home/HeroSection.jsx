import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import GhostChevrons from '../vecta/GhostChevrons';

export default function HeroSection() {
  return (
    <section className="relative bg-vecta-dark overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28">
      {/* Ghost chevrons */}
      <GhostChevrons size={500} className="right-[-80px] top-[10%] hidden md:block" opacity={0.06} />
      <GhostChevrons size={300} className="left-[-60px] bottom-[5%]" opacity={0.03} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-vecta-muted bg-vecta-slate border border-vecta-text/20 px-4 py-2 rounded-full">
            Integração · Automação · Resultado
          </span>
        </motion.div>

        {/* H1 */}
        <div className="mb-6">
          {['Integramos.', 'Automatizamos.', 'Transformamos.'].map((word, i) => (
            <motion.h1
              key={word}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight"
              style={{ color: i === 2 ? '#0284C7' : '#FFFFFF', letterSpacing: '-0.02em' }}
            >
              {word}
            </motion.h1>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-base md:text-lg text-vecta-muted max-w-2xl mb-8 leading-relaxed"
        >
          A VECTA conecta sistemas, elimina processos manuais e transforma operações complexas em fluxos inteligentes — independente da plataforma, independente do porte.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 mb-6"
        >
          <Link
            to="/contato"
            className="shimmer-btn inline-flex items-center justify-center gap-2 bg-vecta-red text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-vecta-red/90 transition-colors text-sm md:text-base"
            aria-label="Agendar diagnóstico gratuito"
          >
            Agendar diagnóstico gratuito
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/solucoes"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 transition-colors text-sm md:text-base"
            aria-label="Ver nossas soluções"
          >
            Ver nossas soluções
          </Link>
        </motion.div>

        {/* Micro detail */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="text-xs text-vecta-muted/60"
        >
          Agnósticos de plataforma · Qualquer porte · Resultado rápido
        </motion.p>
      </div>
    </section>
  );
}