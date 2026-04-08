import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: 'Vocês trabalham com qualquer ERP?',
    a: 'Sim. Temos cases com Bling, e expertise em Omie, Tiny, SAP e outros. Nossa abordagem é agnóstica — escolhemos a melhor integração para o problema, não a que conhecemos de cor.',
  },
  {
    q: 'Preciso trocar meu sistema para trabalhar com vocês?',
    a: 'Não. Nossa proposta é maximizar o que você já tem — integrando, automatizando e otimizando. Mudança de sistema só se fizer sentido real.',
  },
  {
    q: 'Atendem empresas de qualquer porte?',
    a: 'Sim. Atendemos desde operações menores que precisam de uma automação pontual até empresas com múltiplos sistemas e fluxos complexos.',
  },
  {
    q: 'Quanto tempo leva um projeto?',
    a: 'Automações simples: 3 a 7 dias úteis. Integrações completas: 3 a 8 semanas. O prazo é definido na proposta, antes de começar.',
  },
  {
    q: 'Como funciona o investimento?',
    a: 'Por escopo fechado. Após o diagnóstico, apresentamos proposta com valor fixo — sem surpresas no meio do projeto.',
  },
  {
    q: 'Atendem fora de São Paulo?',
    a: 'Sim, 100% remoto. Clientes em todo o Brasil.',
  },
];

export default function FaqSection() {
  return (
    <section className="py-20 md:py-28 bg-vecta-bg">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-vecta-dark mb-12 text-center"
        >
          Perguntas frequentes
        </motion.h2>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <AccordionItem value={`faq-${i}`} className="bg-white rounded-xl border border-vecta-border px-6 shadow-sm">
                <AccordionTrigger className="text-left text-sm md:text-base font-semibold text-vecta-dark hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-vecta-text text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}