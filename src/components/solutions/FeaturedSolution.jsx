import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bling } from '../vecta/BlingText';
import { VectaChevrons } from '../vecta/VectaLogo';
import { ArrowRight, ChevronRight } from 'lucide-react';

const flowSteps = ['Pedido', 'Status no Bling', 'Processamento', 'Cupom gerado', 'Impressora', 'Picking'];

const features = [
  'Disparo automático por mudança de status (configurável)',
  'Cupom com código de barras EAN/QR para leitura rápida',
  'Redução de 40% no tempo de picking: Localização exata (corredor/posição) no cupom.',
  'Evite prejuízos: Bloqueio automático de impressões duplicadas.',
  'Suporte a múltiplas impressoras e filas de impressão',
  'Dashboard de pedidos pendentes de separação',
];

export default function FeaturedSolution() {
  return (
    <section className="py-16 md:py-24 bg-vecta-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-vecta-dark rounded-2xl border-2 border-vecta-blue p-6 md:p-10"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white bg-vecta-red px-3 py-1 rounded-full mb-6">
            Solução exclusiva VECTA
          </span>

          <p className="text-vecta-muted text-base md:text-lg font-medium mb-2">
            Cansado de atrasos na expedição e erros de estoque?
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Integração <Bling /> → Impressora Térmica
          </h2>

          {/* Flow diagram */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-8">
            {flowSteps.map((step, i) => (
              <React.Fragment key={i}>
                <div className="bg-vecta-slate border border-vecta-text/20 rounded-lg px-3 py-2 text-xs md:text-sm font-medium text-white">
                  {step}
                </div>
                {i < flowSteps.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-vecta-blue flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Features */}
          <ul className="space-y-3 mb-8">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <VectaChevrons variant="light" size={14} className="mt-0.5 flex-shrink-0" />
                <span className="text-vecta-muted text-sm leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>

          <p className="text-vecta-blue text-sm font-semibold mb-6 border-l-2 border-vecta-blue pl-3">
            Sua operação de e-commerce pode ser até 3x mais rápida com automação de cupons.
          </p>

          <Link
            to="/contato"
            className="shimmer-btn inline-flex items-center gap-2 bg-vecta-red text-white font-semibold px-7 py-3 rounded-lg hover:bg-vecta-red/90 transition-colors text-sm"
            aria-label="Falar com Especialista agora"
          >
            Falar com Especialista agora
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}