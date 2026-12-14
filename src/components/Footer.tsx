import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock, ChevronRight, ShoppingBag } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 text-slate-200 font-sans border-t border-slate-800 overflow-hidden">
      {/* Luzes de fundo sutis em tom Âmbar */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Conteúdo Principal do Rodapé */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Coluna 1: Logo e Descrição */}
          <div className="space-y-4">
            <Link to="/" className="inline-block group focus:outline-none">
              <img loading="lazy" decoding="async" width={240} height={80} 
                src="/logo.webp" 
                alt="Logo FastBuy" 
                className="h-12 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed">
              Engenharia de rede e infraestrutura corporativa de alta disponibilidade, segurança de borda e performance para e-commerce.
            </p>
          </div>

          {/* Coluna 2: Unidades Operacionais */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              Nossas Unidades
            </h3>
            
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Matriz SP:</strong> Av. das Nações Unidas, 12901
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400/80 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Filial MG:</strong> Av. Getúlio Vargas, 1420
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400/80 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Filial PR:</strong> Av. Sete de Setembro, 4698
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400/80 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Filial RJ:</strong> Av. das Américas, 3500
                </span>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Horários e Contato */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              Horários & Contato
            </h3>

            <ul className="space-y-3 text-sm">
              {/* Destaque Vendas Online 24/7 */}
              <li className="flex items-center gap-2.5 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg">
                <ShoppingBag className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="flex-1 flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold text-xs leading-none">Vendas Online</p>
                    <p className="text-amber-400 font-bold text-xs mt-0.5">Disponível 24h / 7 dias</p>
                  </div>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p><strong className="text-white font-medium">Atendimento Físico:</strong></p>
                  <p className="text-xs text-slate-300">Seg a Sáb: 07:00 às 21:00</p>
                  <p className="text-xs text-slate-300">Domingos: 09:00 às 17:00</p>
                </div>
              </li>

              <li className="pt-2 border-t border-slate-800 flex items-center gap-2.5 text-slate-200">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:contato@fastbuy.com.br" className="hover:text-amber-400 transition-colors">
                  contato@fastbuy.com.br
                </a>
              </li>

              <li className="flex items-center gap-2.5 text-slate-200">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:1140028922" className="hover:text-amber-400 transition-colors">
                  (11) 4002-8922
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Navegação */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              Navegação
            </h3>

            <ul className="space-y-2 text-sm">
              {[
                { label: 'Início', path: '/' },
                { label: 'Sobre Nós', path: '/sobre' },
                { label: 'Inventário', path: '/inventario' },
                { label: 'Rede & Infraestrutura', path: '/rede' },
                { label: 'Nossa Equipe', path: '/equipe' },
              ].map((item) => (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    className="inline-flex items-center gap-2 py-0.5 text-slate-300 hover:text-amber-400 transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Barra de Copyright */}
      <div className="border-t border-slate-800/90 bg-slate-950/90 py-5 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p>© {currentYear} FastBuy. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por{' '}
            <a 
              href="https://www.volpidev.com.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-amber-400 font-semibold hover:text-amber-300 transition-colors underline-offset-2 hover:underline"
            >
              Victor Volpi
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;