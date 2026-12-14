import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { gravarStorage, lerStorage, removerStorage } from '../lib/storage';

// AMBIENTE FICTÍCIO: nenhuma credencial é validada e senhas nunca são gravadas.
export interface Usuario {
  nome: string;
  email: string;
}

interface Pendente extends Usuario {
  destino: string;
}

interface AuthContextValue {
  usuario: Usuario | null;
  pendente: Pendente | null;
  iniciarLogin: (email: string, destino?: string) => void;
  cadastrar: (nome: string, email: string, destino?: string) => void;
  confirmarOtp: () => string | null;
  logout: () => void;
}

const CHAVE_USUARIO = 'fastbuy_usuario';
const CHAVE_CONTAS = 'fastbuy_contas';
const CHAVE_PENDENTE = 'fastbuy_login_pendente';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function nomeDoEmail(email: string): string {
  const base = email.split('@')[0] || 'Cliente';
  return base.charAt(0).toUpperCase() + base.slice(1);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(() => lerStorage<Usuario | null>(CHAVE_USUARIO, null));
  const [pendente, setPendente] = useState<Pendente | null>(() => lerStorage<Pendente | null>(CHAVE_PENDENTE, null));

  const definirPendente = useCallback((p: Pendente) => {
    setPendente(p);
    gravarStorage(CHAVE_PENDENTE, p);
  }, []);

  const iniciarLogin = useCallback(
    (email: string, destino = '/loja') => {
      const contas = lerStorage<Usuario[]>(CHAVE_CONTAS, []);
      const conta = contas.find((c) => c.email.toLowerCase() === email.toLowerCase());
      definirPendente({ nome: conta?.nome ?? nomeDoEmail(email), email, destino });
    },
    [definirPendente]
  );

  const cadastrar = useCallback(
    (nome: string, email: string, destino = '/loja') => {
      const contas = lerStorage<Usuario[]>(CHAVE_CONTAS, []).filter((c) => c.email.toLowerCase() !== email.toLowerCase());
      gravarStorage(CHAVE_CONTAS, [...contas, { nome, email }]);
      definirPendente({ nome, email, destino });
    },
    [definirPendente]
  );

  const confirmarOtp = useCallback((): string | null => {
    if (!pendente) return null;
    const novo: Usuario = { nome: pendente.nome, email: pendente.email };
    setUsuario(novo);
    gravarStorage(CHAVE_USUARIO, novo);
    setPendente(null);
    removerStorage(CHAVE_PENDENTE);
    return pendente.destino;
  }, [pendente]);

  const logout = useCallback(() => {
    setUsuario(null);
    removerStorage(CHAVE_USUARIO);
  }, []);

  const value = useMemo(
    () => ({ usuario, pendente, iniciarLogin, cadastrar, confirmarOtp, logout }),
    [usuario, pendente, iniciarLogin, cadastrar, confirmarOtp, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}
