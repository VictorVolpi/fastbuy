import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItens, abrir } = useCart();

  // Fecha o menu mobile automaticamente ao mudar de rota
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Sobre a FastBuy', path: '/sobre' }, 
    { name: 'Projeto de Rede', path: '/rede' },
    { name: 'Inventário TI & IoT', path: '/inventario' },
    { name: 'Transportes & Afiliados', path: '/afiliados' },
    { name: 'Equipe', path: '/equipe' },
    { name: 'Loja', path: '/loja', destaque: true },
  ];

  return (
    <header className="bg-slate-900/90 border-b border-slate-800/80 sticky top-0 z-50 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        
        {/* Logo FastBuy */}
        <Link 
          to="/" 
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg p-1"
          aria-label="Ir para a página inicial da FastBuy"
        >
          <img decoding="async" width={240} height={80} 
            src="/logo.webp" 
            alt="FastBuy Logo" 
            className="h-9 w-auto object-contain transition-transform group-hover:scale-105 duration-200" 
          />
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-wide text-amber-400 leading-none">
              FastBuy
            </span>
            <span className="text-[11px] italic text-slate-400 font-medium">
              clicou, chegou ;)
            </span>
          </div>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center space-x-1" aria-label="Navegação Principal">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-amber-400 text-slate-950 shadow-sm shadow-amber-400/20'
                    : link.destaque
                    ? 'bg-amber-400/15 text-amber-400 border border-amber-400/40 hover:bg-amber-400/25'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Carrinho + Botão Menu Mobile */}
        <div className="flex items-center gap-1">
        <button
          onClick={abrir}
          className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
          aria-label={`Abrir carrinho. ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`}
        >
          <ShoppingCart className="w-6 h-6" aria-hidden="true" />
          {totalItens > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold flex items-center justify-center">
              {totalItens}
            </span>
          )}
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>
      </div>

      {/* Drawer Navegação Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 pt-2 pb-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                  active
                    ? 'bg-amber-400 text-slate-950'
                    : link.destaque
                    ? 'bg-amber-400/15 text-amber-400 border border-amber-400/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Header;