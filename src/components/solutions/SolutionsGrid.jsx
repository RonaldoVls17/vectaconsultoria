import React from 'react';
import { motion } from 'framer-motion';

const solutions = [
  {
    borderColor: '#0F172A',
    title: 'Diagnóstico & Consultoria Operacional',
    forWho: 'Empresas com operação crescendo e processos ainda manuais',
    delivers: 'Mapeamento de processos, identificação de gargalos, análise de sistemas, relatório com ROI estimado e roadmap de implementação',
    result: 'Clareza total sobre onde sua operação está perdendo dinheiro',
  },
  {
    borderColor: '#0284C7',
    title: 'Integração de Sistemas via API',
    forWho: 'ERPs, plataformas de e-commerce, equipamentos e serviços — se tem API, integramos',
    delivers: 'Bling, Omie, Tiny, SAP, Shopify, VTEX, WooCommerce e outros. Triggers, webhooks, notificações automáticas, dashboards em tempo real',
    result: 'Operação rodando sem intervenção humana nos processos repetitivos',
  },
  {
    borderColor: '#E11D48',
    title: 'Automação de Processos (RPA)',
    forWho: 'Operações com tarefas repetitivas, conferências manuais e emissão manual de documentos',
    delivers: 'Automação de processos repetitivos, emissão de documentos, notificações, aprovações — identificamos e eliminamos o trabalho manual',
    result: 'Redução drástica de erros e retrabalho, equipe focada no que gera valor',
  },
  {
    borderColor: '#7C3AED',
    title: 'Conferência & Controle de Estoque',
    forWho: 'Operações com divergências recorrentes entre sistema e físico',
    delivers: 'Conferência guiada por localização física, relatórios de divergência em tempo real, integração com ERP',
    result: 'Estoque confiável, conferências até 3x mais rápidas',
  },
  {
    borderColor: '#5AC782',
    title: 'Treinamento & Documentação',
    forWho: 'Equipes que precisam operar com autonomia as automações implementadas',
    delivers: 'Capacitação da equipe, documentação técnica e operacional, playbooks e transferência real de conhecimento',
    result: 'Equipe independente e operação sustentável sem depender da consultoria',
  },
];

export default function SolutionsGrid() {
  return (
    <section className="py-16 md:py-24 bg-vecta-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="h-1" style={{ backgroundColor: s.borderColor }} />
              <div className="p-6 md:p-8">
                <h3 className="text-lg md:text-xl font-bold text-vecta-dark mb-5">{s.title}</h3>

                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-vecta-muted">Para quem</span>
                    <p className="text-vecta-text text-sm leading-relaxed mt-1">{s.forWho}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-vecta-muted">O que entregamos</span>
                    <p className="text-vecta-text text-sm leading-relaxed mt-1">{s.delivers}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-vecta-muted">Resultado esperado</span>
                    <p className="text-vecta-dark text-sm font-medium leading-relaxed mt-1">{s.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}