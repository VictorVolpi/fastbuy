// Acesso seguro ao localStorage (pode lançar exceção em modo privado / dados bloqueados)
export function lerStorage<T>(chave: string, padrao: T): T {
  try {
    const bruto = window.localStorage.getItem(chave);
    return bruto ? (JSON.parse(bruto) as T) : padrao;
  } catch {
    return padrao;
  }
}

export function gravarStorage<T>(chave: string, valor: T): void {
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    /* sem persistência disponível: o app continua funcionando em memória */
  }
}

export function removerStorage(chave: string): void {
  try {
    window.localStorage.removeItem(chave);
  } catch {
    /* ignora */
  }
}

export function formatarBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
