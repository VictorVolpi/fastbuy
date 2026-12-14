import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../contexts/AuthContext';

interface CadastroState {
  from?: string;
  abrirCarrinho?: boolean;
}

export function Cadastro() {
  const { cadastrar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const estado = (location.state ?? {}) as CadastroState;
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [erro, setErro] = useState('');

  const destino = estado.abrirCarrinho ? '/loja?carrinho=1' : estado.from ?? '/loja';

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirmar) {
      setErro('As senhas não conferem.');
      return;
    }
    setErro('');
    // A senha nunca é armazenada: apenas nome e e-mail ficam no localStorage (demo).
    cadastrar(nome.trim(), email.trim(), destino);
    navigate('/2fa');
  };

  const classeInput =
    'w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400';

  return (
    <AuthShell titulo="Criar conta" subtitulo="Preencha os dados abaixo (qualquer valor válido é aceito).">
      <form onSubmit={enviar} className="space-y-4" noValidate={false}>
        <div>
          <label htmlFor="cad-nome" className="block text-sm font-medium text-slate-200 mb-1">
            Nome completo
          </label>
          <input id="cad-nome" type="text" required autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} className={classeInput} />
        </div>
        <div>
          <label htmlFor="cad-email" className="block text-sm font-medium text-slate-200 mb-1">
            E-mail
          </label>
          <input id="cad-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={classeInput} />
        </div>
        <div>
          <label htmlFor="cad-senha" className="block text-sm font-medium text-slate-200 mb-1">
            Senha
          </label>
          <input
            id="cad-senha"
            type="password"
            required
            autoComplete="new-password"
            aria-describedby="cad-senha-dica"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className={classeInput}
          />
          <p id="cad-senha-dica" className="text-[11px] text-slate-500 mt-1">
            Mínimo de 6 caracteres.
          </p>
        </div>
        <div>
          <label htmlFor="cad-confirmar" className="block text-sm font-medium text-slate-200 mb-1">
            Confirmar senha
          </label>
          <input
            id="cad-confirmar"
            type="password"
            required
            autoComplete="new-password"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
            className={classeInput}
          />
        </div>
        {erro && (
          <p role="alert" className="text-sm text-red-400">
            {erro}
          </p>
        )}
        <button
          type="submit"
          className="w-full py-2.5 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          Criar conta
        </button>
      </form>

      <div className="mt-5 pt-5 border-t border-slate-800 text-sm text-slate-300 text-center">
        Já tem uma conta?{' '}
        <Link to="/login" state={estado} className="text-amber-400 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 rounded">
          Fazer login
        </Link>
      </div>
    </AuthShell>
  );
}

export default Cadastro;
