import React from 'react';
import { Link } from 'react-router-dom';

interface PaginaErroProps {
  codigo?: 403 | 404;
}

const detalhesErro = {
  403: {
    imagem: '/erros/403.webp',
    titulo: 'Erro 403 — Acesso negado',
    descricao: 'Você não tem permissão para acessar esta página.',
  },
  404: {
    imagem: '/erros/404.webp',
    titulo: 'Erro 404 — Página não encontrada',
    descricao: 'A página que você procura não existe ou foi movida.',
  },
};

export const PaginaErro: React.FC<PaginaErroProps> = ({ codigo = 404 }) => {
  const erroAtual = detalhesErro[codigo] || detalhesErro[404];

  return (
    <div className="relative w-screen h-screen min-h-screen bg-[#22313f] flex items-center justify-center overflow-hidden m-0 p-0">
      {/* Texto acessível para leitores de tela (a mensagem visual está desenhada na imagem) */}
      <div className="sr-only" role="alert">
        <h1>{erroAtual.titulo}</h1>
        <p>{erroAtual.descricao}</p>
      </div>

      {/* Container da imagem com proporção mantida para alinhar a área do clique */}
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={erroAtual.imagem}
          alt={erroAtual.titulo}
          width={1280}
          height={853}
          decoding="async"
          className="w-full h-full object-cover object-center"
        />

        {/* Link Transparente/Camuflado exato sobre o botão desenhado na imagem */}
        <Link
          to="/"
          title="Voltar para o Início"
          aria-label="Voltar para a página inicial da FastBuy"
          className="absolute top-[63%] left-[38%] w-[26%] h-[6%] rounded-full opacity-0 hover:opacity-10 focus-visible:opacity-30 bg-white/20 transition-opacity cursor-pointer z-10"
        />
      </div>
    </div>
  );
};

export default PaginaErro;
