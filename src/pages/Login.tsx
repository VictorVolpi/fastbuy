import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../contexts/AuthContext';

interface LoginState {
  from?: string;
  abrirCarrinho?: boolean;
}

export function Login() {
  const { iniciarLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const estado = (location.state ?? {}) as LoginState;
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const destino = estado.abrirCarrinho ? '/loja?carrinho=1' : estado.from ?? '/loja';

  const preencherDemo = () => {
    setEmail('demo@fastbuy.com.br');
    setSenha('demo1234');
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    iniciarLogin(email.trim(), destino);
    navigate('/2fa');
  };

  return (
    <AuthShell titulo="Fazer login" subtitulo="Entre com seu e-mail e senha (qualquer valor é aceito).">
      <form onSubmit={enviar} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-slate-200 mb-1">
            E-mail
          </label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />
        </div>
        <div>
          <label htmlFor="login-senha" className="block text-sm font-medium text-slate-200 mb-1">
            Senha
          </label>
          <input
            id="login-senha"
            type="password"
            required
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          Entrar
        </button>
        <button
          type="button"
          onClick={preencherDemo}
          className="w-full py-2.5 rounded-full border border-slate-700 text-slate-200 text-sm hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          Preencher Conta Demo
        </button>
      </form>

      <div className="mt-5 pt-5 border-t border-slate-800 text-sm text-slate-300 text-center">
        Novo no FastBuy?{' '}
        <Link
          to="/cadastro"
          state={estado}
          className="text-amber-400 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
        >
          Criar sua conta
        </Link>
      </div>
    </AuthShell>
  );
}

export default Login;
