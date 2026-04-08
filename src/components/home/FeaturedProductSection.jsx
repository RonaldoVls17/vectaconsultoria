import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VectaChevrons } from '../vecta/VectaLogo';
import GhostChevrons from '../vecta/GhostChevrons';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const results = [
  {
    title: 'Impressão fiscal automatizada',
    desc: 'Integração entre Bling ERP e impressora fiscal que elimina completamente a intervenção manual. Pedido no status certo → documento emitido automaticamente. Zero clique, zero fila, zero duplicidade.',
  },
  {
    title: 'Conferência por localização',
    desc: 'Sistema de conferência guiada que respeita a estrutura física do estoque (corredor · prateleira · posição). Conferências 3x mais rápidas, relatório de divergência em tempo real.',
  },
];

const metrics = [
  { value: '100%', label: 'automatizado', sub: 'emissão fiscal sem intervenção humana' },
  { value: '3x', label: 'mais rápido', sub: 'conferência de estoque por localização' },
  { value: 'Zero', label: 'duplicidade', sub: 'controle automático de documentos' },
];

export default function FeaturedProductSection() {
  return (
    <section className="relative py-20 md:py-28 bg-vecta-bg overflow-hidden">
      <GhostChevrons size={350} className="left-[-80px] top-[20%]" opacity={0.04} color="#0F172A" />
      <GhostChevrons size={250} className="right-[-40px] bottom-[10%]" opacity={0.03} color="#0F172A" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-vecta-blue bg-vecta-blue/10 px-4 py-1.5 rounded-full mb-4">
            Case VECTA · Bling ERP
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-vecta-dark mb-4">
            Case: Duarte Peças e Acessórios
          </h2>
          <p className="text-vecta-text text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Como automatizamos impressão fiscal e conferência de estoque por localização para uma operação de varejo de alto volume.
          </p>
        </motion.div>

        {/* Results blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 max-w-4xl mx-auto">
          {results.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl border border-vecta-border shadow-sm p-6 md:p-8"
            >
              <div className="flex items-start gap-3 mb-3">
                <VectaChevrons variant="full" size={18} className="mt-0.5 flex-shrink-0" />
                <h3 className="text-base font-bold text-vecta-dark">{r.title}</h3>
              </div>
              <p className="text-vecta-text text-sm leading-relaxed pl-7">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10"
        >
          {metrics.map((m, i) => (
            <div key={i} className="text-center">
              <div className="flex items-baseline gap-1.5 justify-center">
                <span className="text-4xl md:text-5xl font-extrabold text-vecta-blue">{m.value}</span>
                <span className="text-lg font-bold text-vecta-dark">{m.label}</span>
              </div>
              <p className="text-vecta-muted text-xs mt-1">{m.sub}</p>
            </div>
          ))}
        </motion.div>

        <div className="text-center">
          <Link
            to="/contato"
            className="shimmer-btn inline-flex items-center gap-2 bg-vecta-red text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-vecta-red/90 transition-colors"
            aria-label="Tem um desafio parecido? Vamos conversar."
          >
            Tem um desafio parecido? Vamos conversar.
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}