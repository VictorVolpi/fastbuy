import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, CreditCard, FileText, Minus, Plus, QrCode, ShoppingCart, Trash2, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import type { FormaPagamento, Pedido } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { PRODUTOS } from '../data/produtos';
import { formatarBRL } from '../lib/storage';

type Etapa = 'itens' | 'pagamento' | 'confirmado';

// QR Code FICTÍCIO (apenas ilustrativo, não codifica nenhum dado)
function QrFicticio() {
  const tamanho = 25;
  const celulas = useMemo(() => {
    const lista: { x: number; y: number }[] = [];
    let semente = 20260;
    const finder = (x: number, y: number) =>
      (x < 8 && y < 8) || (x >= tamanho - 8 && y < 8) || (x < 8 && y >= tamanho - 8);
    for (let y = 0; y < tamanho; y++) {
      for (let x = 0; x < tamanho; x++) {
        if (finder(x, y)) continue;
        semente = (semente * 1103515245 + 12345) & 0x7fffffff;
        if (semente % 100 < 48) lista.push({ x, y });
      }
    }
    return lista;
  }, []);

  const marcador = (ox: number, oy: number) => (
    <g key={`${ox}-${oy}`}>
      <rect x={ox} y={oy} width={7} height={7} fill="#0f172a" />
      <rect x={ox + 1} y={oy + 1} width={5} height={5} fill="#fff" />
      <rect x={ox + 2} y={oy + 2} width={3} height={3} fill="#0f172a" />
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${tamanho} ${tamanho}`}
      role="img"
      aria-label="QR Code PIX fictício de demonstração"
      className="w-40 h-40 bg-white rounded-lg p-2"
      shapeRendering="crispEdges"
    >
      {celulas.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={1} height={1} fill="#0f172a" />
      ))}
      {marcador(0, 0)}
      {marcador(tamanho - 7, 0)}
      {marcador(0, tamanho - 7)}
    </svg>
  );
}

const ROTULO_PAGAMENTO: Record<FormaPagamento, string> = {
  pix: 'PIX',
  cartao: 'Cartão de crédito',
  boleto: 'Boleto bancário',
};

export function CartDrawer() {
  const { itens, totalItens, subtotal, frete, total, aberto, fechar, alterarQuantidade, remover, finalizarPedido } = useCart();
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [etapa, setEtapa] = useState<Etapa>('itens');
  const [pagamento, setPagamento] = useState<FormaPagamento>('pix');
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);

  // Fecha com ESC e move o foco para dentro do drawer ao abrir
  useEffect(() => {
    if (!aberto) return;
    botaoFecharRef.current?.focus();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar();
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [aberto, fechar]);

  if (!aberto) return null;

  const fecharTudo = () => {
    fechar();
    setEtapa('itens');
    setPedido(null);
  };

  const fecharPedido = () => {
    if (!usuario) {
      fechar();
      navigate('/login', { state: { from: '/loja', abrirCarrinho: true } });
      return;
    }
    setEtapa('pagamento');
  };

  const confirmar = () => {
    if (!usuario) return;
    const novo = finalizarPedido(usuario.email, pagamento);
    setPedido(novo);
    setEtapa('confirmado');
  };

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/60" onClick={fecharTudo} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho de compras"
        className="absolute right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-amber-400" aria-hidden="true" />
            {etapa === 'itens' && `Carrinho (${totalItens})`}
            {etapa === 'pagamento' && 'Pagamento'}
            {etapa === 'confirmado' && 'Pedido confirmado'}
          </h2>
          <button
            ref={botaoFecharRef}
            onClick={fecharTudo}
            aria-label="Fechar carrinho"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {etapa === 'itens' && (
            <>
              {itens.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-16">Seu carrinho está vazio.</p>
              ) : (
                <ul className="space-y-4">
                  {itens.map((item) => {
                    const p = PRODUTOS.find((x) => x.id === item.id);
                    if (!p) return null;
                    return (
                      <li key={item.id} className="flex gap-3 bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                        <img
                          src={p.imagem}
                          alt={p.titulo}
                          width={p.largura}
                          height={p.altura}
                          loading="lazy"
                          decoding="async"
                          className="w-20 h-20 object-contain rounded-lg bg-slate-800 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-200 line-clamp-2">{p.titulo}</p>
                          <p className="text-amber-400 font-bold mt-1">{formatarBRL(p.preco)}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => alterarQuantidade(item.id, -1)}
                              aria-label={`Diminuir quantidade de ${p.titulo}`}
                              className="p-1 rounded-md bg-slate-800 text-slate-200 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-6 text-center text-sm text-white" aria-live="polite">
                              {item.quantidade}
                            </span>
                            <button
                              onClick={() => alterarQuantidade(item.id, 1)}
                              aria-label={`Aumentar quantidade de ${p.titulo}`}
                              className="p-1 rounded-md bg-slate-800 text-slate-200 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => remover(item.id)}
                              aria-label={`Remover ${p.titulo} do carrinho`}
                              className="ml-auto p-1.5 rounded-md text-red-400 hover:bg-red-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}

          {etapa === 'pagamento' && (
            <div className="space-y-5">
              <p className="text-xs text-slate-400">
                Ambiente fictício de demonstração: nenhum pagamento real é processado e nenhum dado de pagamento é armazenado.
              </p>
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-white mb-2">Forma de pagamento</legend>
                {(['pix', 'cartao', 'boleto'] as FormaPagamento[]).map((forma) => {
                  const Icone = forma === 'pix' ? QrCode : forma === 'cartao' ? CreditCard : FileText;
                  return (
                    <label
                      key={forma}
                      htmlFor={`pagamento-${forma}`}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
                        pagamento === forma ? 'border-amber-400 bg-amber-400/10' : 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
                      }`}
                    >
                      <input
                        id={`pagamento-${forma}`}
                        type="radio"
                        name="pagamento"
                        value={forma}
                        checked={pagamento === forma}
                        onChange={() => setPagamento(forma)}
                        className="accent-amber-400"
                      />
                      <Icone className="w-5 h-5 text-amber-400" aria-hidden="true" />
                      <span className="text-sm text-slate-100">{ROTULO_PAGAMENTO[forma]}</span>
                    </label>
                  );
                })}
              </fieldset>

              {pagamento === 'pix' && (
                <div className="flex flex-col items-center gap-3 bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                  <QrFicticio />
                  <p className="text-xs text-slate-400 text-center">PIX copia e cola (fictício)</p>
                  <code className="text-[10px] text-slate-300 break-all bg-slate-900 rounded-md px-2 py-1">
                    00020126FASTBUY-DEMO-0000-0000-FICTICIO5204000053039865802BR
                  </code>
                </div>
              )}

              {pagamento === 'cartao' && (
                <div className="space-y-3 bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                  <div>
                    <label htmlFor="cartao-numero" className="block text-xs text-slate-300 mb-1">
                      Número do cartão
                    </label>
                    <input
                      id="cartao-numero"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="0000 0000 0000 0000"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="cartao-nome" className="block text-xs text-slate-300 mb-1">
                      Nome impresso no cartão
                    </label>
                    <input
                      id="cartao-nome"
                      type="text"
                      autoComplete="off"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cartao-validade" className="block text-xs text-slate-300 mb-1">
                        Validade
                      </label>
                      <input
                        id="cartao-validade"
                        type="text"
                        autoComplete="off"
                        placeholder="MM/AA"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="cartao-cvv" className="block text-xs text-slate-300 mb-1">
                        CVV
                      </label>
                      <input
                        id="cartao-cvv"
                        type="password"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="000"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500">Campos opcionais nesta demonstração.</p>
                </div>
              )}

              {pagamento === 'boleto' && (
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
                  <p className="text-xs text-slate-400">Linha digitável (fictícia)</p>
                  <code className="text-[11px] text-slate-300 break-all block bg-slate-900 rounded-md px-2 py-1">
                    00000.00000 00000.000000 00000.000000 0 00000000000000
                  </code>
                </div>
              )}
            </div>
          )}

          {etapa === 'confirmado' && pedido && (
            <div className="flex flex-col items-center text-center gap-3 py-8">
              <CheckCircle2 className="w-14 h-14 text-emerald-400" aria-hidden="true" />
              <h3 className="text-xl font-bold text-white">Pedido confirmado!</h3>
              <p className="text-sm text-slate-300">
                Número do pedido: <strong className="text-amber-400">{pedido.id}</strong>
              </p>
              <p className="text-sm text-slate-400">
                {ROTULO_PAGAMENTO[pedido.pagamento]} — {formatarBRL(pedido.total)}
              </p>
              <p className="text-xs text-slate-500">Acompanhe em “Devoluções e Pedidos” na loja.</p>
              <Link
                to="/loja"
                onClick={fecharTudo}
                className="mt-2 px-5 py-2.5 rounded-full bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
              >
                Continuar comprando
              </Link>
            </div>
          )}
        </div>

        {etapa !== 'confirmado' && itens.length > 0 && (
          <div className="border-t border-slate-800 px-5 py-4 space-y-3 bg-slate-900">
            <dl className="text-sm space-y-1">
              <div className="flex justify-between text-slate-300">
                <dt>Subtotal</dt>
                <dd>{formatarBRL(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-slate-300">
                <dt>Frete</dt>
                <dd>{frete === 0 ? 'GRÁTIS' : formatarBRL(frete)}</dd>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-1">
                <dt>Total</dt>
                <dd>{formatarBRL(total)}</dd>
              </div>
            </dl>
            {etapa === 'itens' ? (
              <button
                onClick={fecharPedido}
                className="w-full py-3 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
              >
                Fechar pedido
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setEtapa('itens')}
                  className="px-4 py-3 rounded-full border border-slate-700 text-slate-200 text-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  Voltar
                </button>
                <button
                  onClick={confirmar}
                  className="flex-1 py-3 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
                >
                  Confirmar pedido
                </button>
              </div>
            )}
            {!usuario && etapa === 'itens' && (
              <p className="text-[11px] text-slate-500 text-center">Você será levado ao login; o carrinho é mantido.</p>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
