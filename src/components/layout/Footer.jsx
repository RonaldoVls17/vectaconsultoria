import React from 'react';
import { Link } from 'react-router-dom';
import { VectaChevrons, VectaWordmark } from '../vecta/VectaLogo';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Soluções', path: '/solucoes' },
  { label: 'Contato', path: '/contato' },
];

const solutionLinks = [
  'Diagnóstico & Consultoria',
  'Integração de Sistemas via API',
  'Automação de Processos (RPA)',
  'Conferência de Estoque',
  'Treinamento & Documentação',
];

export default function Footer() {
  return (
    <footer className="bg-vecta-dark">
      {/* Red top line */}
      <div className="h-[3px] bg-vecta-red w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Logo + tagline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <VectaChevrons variant="light" size={28} />
              <VectaWordmark variant="light" />
            </div>
            <p className="text-vecta-muted text-sm leading-relaxed mb-3">
              Integração de Sistemas · Automação de Processos
            </p>
            <p className="text-vecta-muted/60 text-xs">
              Vínculos · Estratégia · Conectividade · Tecnologia · Automação
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Navegação</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-vecta-muted text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Soluções */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Soluções</h4>
            <ul className="space-y-2">
              {solutionLinks.map((label) => (
                <li key={label}>
                  <Link to="/solucoes" className="text-vecta-muted text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20quero%20agendar%20um%20diagn%C3%B3stico%20gratuito%20com%20a%20VECTA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-vecta-muted hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:contato@vectaconsultoria.com.br" className="text-vecta-muted hover:text-white transition-colors">
                  contato@vectaconsultoria.com.br
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/company/vecta-consultoria" target="_blank" rel="noopener noreferrer" className="text-vecta-muted hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li className="text-vecta-muted/60 text-xs pt-1">Atendimento remoto · Brasil</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-vecta-muted/60 text-xs">
            © 2025 VECTA Consultoria & Automação. Todos os direitos reservados.
          </p>
          <p className="text-vecta-muted/40 text-xs">
            Desenvolvido com propósito.
          </p>
        </div>
      </div>
    </footer>
  );
}