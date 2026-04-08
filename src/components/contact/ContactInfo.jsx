import React from 'react';
import { VectaChevrons } from '../vecta/VectaLogo';
import { Check, MessageCircle, Mail, ExternalLink, Clock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const reasons = [
  'Identificamos exatamente onde sua operação está perdendo dinheiro',
  'Apresentamos um plano claro com ROI estimado',
  'Você decide se faz sentido — sem pressão',
  'Resposta garantida em até 24 horas úteis',
];

export default function ContactInfo() {
  return (
    <div className="bg-vecta-bg border border-vecta-border rounded-xl p-6 md:p-8">
      {/* Why diagnóstico */}
      <div className="flex items-center gap-2 mb-5">
        <VectaChevrons variant="full" size={20} />
        <h3 className="text-base font-bold text-vecta-dark">Por que fazer o diagnóstico?</h3>
      </div>

      <ul className="space-y-3 mb-6">
        {reasons.map((r, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-vecta-blue mt-0.5 flex-shrink-0" />
            <span className="text-vecta-text text-sm leading-relaxed">{r}</span>
          </li>
        ))}
      </ul>

      <Separator className="bg-vecta-border my-6" />

      {/* Contact details */}
      <div className="space-y-3">
        <a
          href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20quero%20agendar%20um%20diagn%C3%B3stico%20gratuito%20com%20a%20VECTA"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 text-vecta-text text-sm hover:text-vecta-blue transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-vecta-blue" />
          WhatsApp
        </a>
        <a
          href="mailto:contato@vectaconsultoria.com.br"
          className="flex items-center gap-2.5 text-vecta-text text-sm hover:text-vecta-blue transition-colors"
        >
          <Mail className="w-4 h-4 text-vecta-blue" />
          contato@vectaconsultoria.com.br
        </a>
        <a
          href="https://linkedin.com/company/vecta-consultoria"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 text-vecta-text text-sm hover:text-vecta-blue transition-colors"
        >
          <ExternalLink className="w-4 h-4 text-vecta-blue" />
          LinkedIn
        </a>
      </div>

      <Separator className="bg-vecta-border my-6" />

      <div className="flex items-center gap-2.5">
        <Clock className="w-4 h-4 text-vecta-muted" />
        <span className="text-vecta-muted text-sm">Segunda a sexta, 9h às 18h (horário de Brasília)</span>
      </div>
    </div>
  );
}