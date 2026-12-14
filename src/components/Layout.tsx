import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  // Lista de rotas válidas onde o Header e Footer devem aparecer
  const rotasValidas = [
    '/',
    '/sobre',
    '/inventario',
    '/rede',
    '/equipe',
    '/afiliados'
  ];

  // Se a rota atual não estiver na lista de rotas válidas, trata-se de uma página de erro
  const ehPaginaErro = !rotasValidas.includes(location.pathname);

  // Se for página de erro, renderiza apenas o conteúdo em tela cheia sem Header e Footer
  if (ehPaginaErro) {
    return (
      <main className="w-screen h-screen overflow-hidden m-0 p-0">
        {children}
      </main>
    );
  }

  // Layout padrão para as páginas normais
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Cabeçalho da aplicação (Navbar / Header) */}
      <Header />

      {/* Conteúdo dinâmico das rotas */}
      <main className="flex-1">
        {children}
      </main>

      {/* Rodapé fixado na parte inferior */}
      <Footer />
    </div>
  );
}