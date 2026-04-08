import React from 'react';
import { motion } from 'framer-motion';
import { VectaChevrons } from '../vecta/VectaLogo';
import { Bling } from '../vecta/BlingText';
import { ExternalLink } from 'lucide-react';

export default function FounderSection() {
  return (
    <section className="py-20 md:py-28 bg-vecta-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-vecta-dark mb-12 text-center"
        >
          Quem está por trás
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-sm border border-vecta-border p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center"
        >
          {/* Avatar */}
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-vecta-dark flex items-center justify-center flex-shrink-0">
            <VectaChevrons variant="light" size={48} />
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-vecta-dark">Ronaldo Souza</h3>
            <p className="text-vecta-blue font-medium text-sm mb-4">Fundador & Consultor Principal</p>
            <p className="text-vecta-text text-sm md:text-base leading-relaxed mb-5">
              Especialista em <Bling /> ERP e automação de operações logísticas, Ronaldo fundou a VECTA para resolver as dores que viu repetidamente em e-commerces que cresciam rápido, mas operavam no limite.
            </p>
            <a
              href="https://linkedin.com/company/vecta-consultoria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-vecta-border text-vecta-text text-sm font-medium px-4 py-2 rounded-lg hover:bg-vecta-bg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}