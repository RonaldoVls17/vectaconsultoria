import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const steps = [
  { num: '01', title: 'Diagnóstico', desc: 'Mapeamos sua operação atual e identificamos gargalos' },
  { num: '02', title: 'Proposta', desc: 'Apresentamos o plano com escopo, prazo e ROI esperado' },
  { num: '03', title: 'Implementação', desc: 'Desenvolvemos e configuramos as automações' },
  { num: '04', title: 'Treinamento', desc: 'Capacitamos sua equipe para operar as soluções' },
  { num: '05', title: 'Suporte', desc: 'Acompanhamento contínuo e melhorias constantes' },
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-vecta-dark mb-4">
            Do diagnóstico ao resultado em 5 etapas
          </h2>
        </motion.div>

        {/* Desktop horizontal timeline */}
        <div className="hidden md:flex items-start justify-between relative">
          {/* Dashed line */}
          <div className="absolute top-6 left-[8%] right-[8%] h-px border-t-2 border-dashed border-vecta-blue/30" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center relative z-10 flex-1"
            >
              <div className="w-12 h-12 rounded-full bg-vecta-blue text-white flex items-center justify-center font-bold text-sm mb-4 shadow-lg shadow-vecta-blue/20">
                {step.num}
              </div>
              <h3 className="text-base font-bold text-vecta-dark mb-2">{step.title}</h3>
              <p className="text-sm text-vecta-muted max-w-[160px] leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden relative pl-8">
          <div className="absolute left-[15px] top-0 bottom-0 w-px border-l-2 border-dashed border-vecta-blue/30" />
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-8 last:mb-0"
            >
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-vecta-blue text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-vecta-blue/20">
                {step.num}
              </div>
              <div className="pl-4">
                <h3 className="text-base font-bold text-vecta-dark mb-1">{step.title}</h3>
                <p className="text-sm text-vecta-muted leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}