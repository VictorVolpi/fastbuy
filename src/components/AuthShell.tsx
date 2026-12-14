import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

interface AuthShellProps {
  titulo: string;
  subtitulo?: string;
  children: ReactNode;
}

// Moldura centralizada e limpa usada nas telas de login, cadastro e 2FA
export function AuthShell({ titulo, subtitulo, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center px-4 py-10">
      <Link
        to="/loja"
        aria-label="Ir para a loja FastBuy"
        className="flex items-center gap-3 mb-8 rounded-lg p-1 focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <img src="/logo.webp" alt="FastBuy" width={240} height={80} decoding="async" className="h-10 w-auto" />
      </Link>

      <main className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <h1 className="text-2xl font-bold text-white">{titulo}</h1>
        {subtitulo && <p className="text-sm text-slate-400 mt-1">{subtitulo}</p>}
        <div className="mt-5">{children}</div>
        <p className="mt-6 flex items-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-amber-400" aria-hidden="true" />
          Projeto fictício de demonstração. Nenhum dado é enviado a servidores.
        </p>
      </main>
    </div>
  );
}

export default AuthShell;
