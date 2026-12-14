import { useEffect, useRef, useState } from 'react';
import type { ClipboardEvent, FormEvent, KeyboardEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../contexts/AuthContext';

const TAMANHO = 6;

export function TwoFactor() {
  const { pendente, confirmarOtp } = useAuth();
  const navigate = useNavigate();
  const [digitos, setDigitos] = useState<string[]>(Array(TAMANHO).fill(''));
  const [erro, setErro] = useState('');
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  // Sem login em andamento, volta para o login
  if (!pendente) return <Navigate to="/login" replace />;

  const atualizar = (indice: number, valor: string) => {
    const limpo = valor.replace(/\D/g, '');
    if (!limpo && valor !== '') return;
    const novos = [...digitos];
    novos[indice] = limpo.slice(-1);
    setDigitos(novos);
    setErro('');
    if (limpo && indice < TAMANHO - 1) refs.current[indice + 1]?.focus();
  };

  const aoTeclar = (indice: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digitos[indice] && indice > 0) {
      refs.current[indice - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && indice > 0) refs.current[indice - 1]?.focus();
    if (e.key === 'ArrowRight' && indice < TAMANHO - 1) refs.current[indice + 1]?.focus();
  };

  const aoColar = (e: ClipboardEvent<HTMLInputElement>) => {
    const texto = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, TAMANHO);
    if (!texto) return;
    e.preventDefault();
    const novos = Array(TAMANHO).fill('');
    texto.split('').forEach((d, i) => (novos[i] = d));
    setDigitos(novos);
    setErro('');
    refs.current[Math.min(texto.length, TAMANHO - 1)]?.focus();
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (digitos.some((d) => d === '')) {
      setErro('Digite os 6 dígitos do código.');
      return;
    }
    const destino = confirmarOtp();
    navigate(destino ?? '/loja', { replace: true });
  };

  return (
    <AuthShell titulo="Verificação em duas etapas" subtitulo={`Enviamos um código de 6 dígitos para ${pendente.email}.`}>
      <form onSubmit={enviar}>
        <fieldset>
          <legend className="block text-sm font-medium text-slate-200 mb-2">Código de verificação</legend>
          <div className="flex justify-between gap-2">
            {digitos.map((d, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                maxLength={1}
                value={d}
                aria-label={`Dígito ${i + 1} de ${TAMANHO}`}
                onChange={(e) => atualizar(i, e.target.value)}
                onKeyDown={(e) => aoTeclar(i, e)}
                onPaste={aoColar}
                onFocus={(e) => e.target.select()}
                className="w-11 h-12 text-center text-xl font-bold bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            ))}
          </div>
        </fieldset>
        <p className="text-[11px] text-slate-500 mt-3">Ambiente fictício: digite qualquer código de 6 dígitos.</p>
        {erro && (
          <p role="alert" className="text-sm text-red-400 mt-2">
            {erro}
          </p>
        )}
        <button
          type="submit"
          className="mt-5 w-full py-2.5 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          Verificar e entrar
        </button>
      </form>
    </AuthShell>
  );
}

export default TwoFactor;
