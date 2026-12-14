import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { PRODUTOS } from '../data/produtos';
import { gravarStorage, lerStorage } from '../lib/storage';

export type FormaPagamento = 'pix' | 'cartao' | 'boleto';

export interface ItemCarrinho {
  id: string;
  quantidade: number;
}

export interface Pedido {
  id: string;
  email: string;
  data: string;
  itens: { id: string; titulo: string; quantidade: number; preco: number }[];
  subtotal: number;
  frete: number;
  total: number;
  pagamento: FormaPagamento;
  status: string;
}

interface CartContextValue {
  itens: ItemCarrinho[];
  totalItens: number;
  subtotal: number;
  frete: number;
  total: number;
  aberto: boolean;
  abrir: () => void;
  fechar: () => void;
  adicionar: (id: string) => void;
  alterarQuantidade: (id: string, delta: number) => void;
  remover: (id: string) => void;
  finalizarPedido: (email: string, pagamento: FormaPagamento) => Pedido;
  pedidosDe: (email: string) => Pedido[];
}

const CHAVE_CARRINHO = 'fastbuy_carrinho';
const CHAVE_PEDIDOS = 'fastbuy_pedidos';
const FRETE_FIXO = 29.9;
const MAX_POR_ITEM = 10;

const CartContext = createContext<CartContextValue | undefined>(undefined);

function produtoPorId(id: string) {
  return PRODUTOS.find((p) => p.id === id);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>(() =>
    lerStorage<ItemCarrinho[]>(CHAVE_CARRINHO, []).filter((i) => produtoPorId(i.id) && i.quantidade > 0)
  );
  const [pedidos, setPedidos] = useState<Pedido[]>(() => lerStorage<Pedido[]>(CHAVE_PEDIDOS, []));
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    gravarStorage(CHAVE_CARRINHO, itens);
  }, [itens]);

  const adicionar = useCallback((id: string) => {
    const produto = produtoPorId(id);
    if (!produto) return;
    const limite = Math.min(produto.estoque, MAX_POR_ITEM);
    setItens((atual) => {
      const existente = atual.find((i) => i.id === id);
      if (existente) {
        return atual.map((i) => (i.id === id ? { ...i, quantidade: Math.min(i.quantidade + 1, limite) } : i));
      }
      return [...atual, { id, quantidade: 1 }];
    });
  }, []);

  const alterarQuantidade = useCallback((id: string, delta: number) => {
    const produto = produtoPorId(id);
    if (!produto) return;
    const limite = Math.min(produto.estoque, MAX_POR_ITEM);
    setItens((atual) =>
      atual
        .map((i) => (i.id === id ? { ...i, quantidade: Math.min(i.quantidade + delta, limite) } : i))
        .filter((i) => i.quantidade > 0)
    );
  }, []);

  const remover = useCallback((id: string) => {
    setItens((atual) => atual.filter((i) => i.id !== id));
  }, []);

  const { subtotal, frete } = useMemo(() => {
    let sub = 0;
    let cobraFrete = false;
    for (const item of itens) {
      const p = produtoPorId(item.id);
      if (!p) continue;
      sub += p.preco * item.quantidade;
      if (!p.freteGratis) cobraFrete = true;
    }
    return { subtotal: sub, frete: cobraFrete ? FRETE_FIXO : 0 };
  }, [itens]);

  const totalItens = useMemo(() => itens.reduce((acc, i) => acc + i.quantidade, 0), [itens]);

  const finalizarPedido = useCallback(
    (email: string, pagamento: FormaPagamento): Pedido => {
      const pedido: Pedido = {
        id: `FB-${Date.now().toString(36).toUpperCase()}`,
        email,
        data: new Date().toISOString(),
        itens: itens.flatMap((i) => {
          const p = produtoPorId(i.id);
          return p ? [{ id: p.id, titulo: p.titulo, quantidade: i.quantidade, preco: p.preco }] : [];
        }),
        subtotal,
        frete,
        total: subtotal + frete,
        pagamento,
        status: pagamento === 'pix' ? 'Pagamento confirmado' : 'Aguardando confirmação',
      };
      const novos = [pedido, ...pedidos];
      setPedidos(novos);
      gravarStorage(CHAVE_PEDIDOS, novos);
      setItens([]);
      return pedido;
    },
    [itens, pedidos, subtotal, frete]
  );

  const pedidosDe = useCallback(
    (email: string) => pedidos.filter((p) => p.email.toLowerCase() === email.toLowerCase()),
    [pedidos]
  );

  const abrir = useCallback(() => setAberto(true), []);
  const fechar = useCallback(() => setAberto(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      itens,
      totalItens,
      subtotal,
      frete,
      total: subtotal + frete,
      aberto,
      abrir,
      fechar,
      adicionar,
      alterarQuantidade,
      remover,
      finalizarPedido,
      pedidosDe,
    }),
    [itens, totalItens, subtotal, frete, aberto, abrir, fechar, adicionar, alterarQuantidade, remover, finalizarPedido, pedidosDe]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>');
  return ctx;
}
