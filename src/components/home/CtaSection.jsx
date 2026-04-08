import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CtaSection() {
  return (
    <section className="bg-vecta-red py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight"
        >
          Pronto para parar de apagar incêndios?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto"
        >
          Agende um diagnóstico gratuito e descubra quanto sua operação está perdendo sem automação.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link
            to="/contato"
            className="inline-flex items-center justify-center bg-white text-vecta-red font-bold px-8 py-4 rounded-lg hover:bg-white/90 transition-colors text-sm md:text-base"
            aria-label="Agendar agora"
          >
            Agendar agora
          </Link>
        </motion.div>
      </div>
    </section>
  );
}