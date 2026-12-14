import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, ChevronDown, MapPin, Package, Search, ShoppingCart, X } from 'lucide-react';
import { CATEGORIAS, PRODUTOS } from '../data/produtos';
import type { Categoria, Produto } from '../data/produtos';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import type { Pedido } from '../contexts/CartContext';
import { formatarBRL, gravarStorage, lerStorage } from '../lib/storage';

type Ordenacao = 'destaque' | 'menor' | 'maior' | 'avaliacao';
type Visao = 'todos' | 'ofertas' | 'vendidos';

const FAIXAS_PRECO = [
  { rotulo: 'Até R$ 500', min: 0, max: 500 },
  { rotulo: 'R$ 500 a R$ 1.500', min: 500, max: 1500 },
  { rotulo: 'R$ 1.500 a R$ 3.500', min: 1500, max: 3500 },
  { rotulo: 'Mais de R$ 3.500', min: 3500, max: Infinity },
];

const CHAVE_CEP = 'fastbuy_cep';

function formatarCep(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

function Estrelas({ nota }: { nota: number }) {
  const cheias = Math.round(nota);
  return (
    <span aria-label={`${nota.toString().replace('.', ',')} de 5 estrelas`} role="img" className="text-base leading-none tracking-tight">
      <span className="text-amber-400" aria-hidden="true">
        {'★'.repeat(cheias)}
      </span>
      <span className="text-slate-600" aria-hidden="true">
        {'☆'.repeat(5 - cheias)}
      </span>
    </span>
  );
}

function PrecoGrande({ valor }: { valor: number }) {
  const centavos = Math.round((valor - Math.floor(valor)) * 100)
    .toString()
    .padStart(2, '0');
  return (
    <span className="text-white font-semibold flex items-start leading-none">
      <span className="text-sm mt-1 mr-0.5">R$</span>
      <span className="text-3xl">{Math.floor(valor).toLocaleString('pt-BR')}</span>
      <span className="text-sm mt-1">,{centavos}</span>
    </span>
  );
}

function CardProduto({ produto, dataEntrega, adicionado, aoAdicionar }: {
  produto: Produto;
  dataEntrega: string;
  adicionado: boolean;
  aoAdicionar: () => void;
}) {
  return (
    <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:border-slate-600 transition">
      <div className="relative bg-slate-800">
        {produto.selo && (
          <span
            className={`absolute top-2 left-2 z-10 text-[11px] font-bold px-2.5 py-1 rounded-md ${
              produto.selo === 'Mais Vendido' ? 'bg-orange-500 text-white' : 'bg-slate-950 text-amber-400 border border-amber-400/50'
            }`}
          >
            {produto.selo}
          </span>
        )}
        <img
          src={produto.imagem}
          alt={produto.titulo}
          width={produto.largura}
          height={produto.altura}
          loading="lazy"
          decoding="async"
          className="w-full aspect-square object-contain"
        />
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h2 className="text-sm text-slate-100 line-clamp-3 leading-snug" title={produto.titulo}>
          {produto.titulo}
        </h2>

        <div className="flex items-center gap-2">
          <Estrelas nota={produto.avaliacao} />
          <span className="text-xs text-sky-400">({produto.numAvaliacoes})</span>
        </div>
        <p className="text-xs text-slate-400">Mais de {produto.compras} compras no mês passado</p>

        <div className="mt-1">
          <PrecoGrande valor={produto.preco} />
          {produto.precoAntigo && (
            <p className="text-xs text-slate-400 mt-1">
              De: <span className="line-through">{formatarBRL(produto.precoAntigo)}</span>
            </p>
          )}
          <p className="text-xs text-slate-300 mt-1">à vista no PIX ou em até {produto.parcelas}x sem juros</p>
        </div>

        <div className="text-xs mt-1 space-y-0.5">
          {produto.freteGratis ? (
            <p className="text-slate-300">
              <strong className="text-emerald-400">Entrega GRÁTIS:</strong> {dataEntrega}
            </p>
          ) : (
            <p className="text-slate-300">Frete: {formatarBRL(29.9)} — {dataEntrega}</p>
          )}
          <p className={produto.estoque <= 10 ? 'text-orange-400 font-medium' : 'text-emerald-400'}>
            {produto.estoque <= 10 ? `Somente ${produto.estoque} em estoque` : 'Em estoque'}
          </p>
        </div>

        <button
          onClick={aoAdicionar}
          className={`mt-auto pt-0 w-full py-2.5 rounded-full font-bold text-sm transition focus:outline-none focus:ring-2 focus:ring-amber-300 ${
            adicionado ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
          }`}
          aria-label={`Adicionar ${produto.titulo} ao carrinho`}
        >
          {adicionado ? (
            <span className="inline-flex items-center justify-center gap-1.5">
              <Check className="w-4 h-4" aria-hidden="true" /> Adicionado!
            </span>
          ) : (
            'Adicionar ao carrinho'
          )}
        </button>
      </div>
    </article>
  );
}

export function Loja() {
  const { usuario, logout } = useAuth();
  const { totalItens, abrir, adicionar, pedidosDe } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  // Busca
  const [deptoBusca, setDeptoBusca] = useState<'Todos' | Categoria>('Todos');
  const [termoDigitado, setTermoDigitado] = useState('');
  const [termo, setTermo] = useState('');

  // Filtros
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [visao, setVisao] = useState<Visao>('todos');
  const [freteGratis, setFreteGratis] = useState(false);
  const [minAvaliacao, setMinAvaliacao] = useState(0);
  const [faixa, setFaixa] = useState<number | null>(null);
  const [apenasOfertas, setApenasOfertas] = useState(false);
  const [ordenacao, setOrdenacao] = useState<Ordenacao>('destaque');

  // UI
  const [adicionadoId, setAdicionadoId] = useState<string | null>(null);
  const [menuConta, setMenuConta] = useState(false);
  const [modalCep, setModalCep] = useState(false);
  const [modalPedidos, setModalPedidos] = useState(false);
  const [cep, setCep] = useState(() => lerStorage<string>(CHAVE_CEP, '01310-100'));
  const [cepDigitado, setCepDigitado] = useState('');
  const [cepErro, setCepErro] = useState('');
  const contaRef = useRef<HTMLDivElement>(null);

  const dataEntrega = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  }, []);

  // Volta do login com o carrinho aberto
  useEffect(() => {
    if (searchParams.get('carrinho') === '1') {
      abrir();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, abrir]);

  // Feedback visual do botão "Adicionar ao carrinho"
  useEffect(() => {
    if (!adicionadoId) return;
    const t = window.setTimeout(() => setAdicionadoId(null), 1400);
    return () => window.clearTimeout(t);
  }, [adicionadoId]);

  // Fecha o menu da conta ao clicar fora
  useEffect(() => {
    if (!menuConta) return;
    const aoClicar = (e: MouseEvent) => {
      if (contaRef.current && !contaRef.current.contains(e.target as Node)) setMenuConta(false);
    };
    document.addEventListener('mousedown', aoClicar);
    return () => document.removeEventListener('mousedown', aoClicar);
  }, [menuConta]);

  // ESC fecha modais
  useEffect(() => {
    if (!modalCep && !modalPedidos) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalCep(false);
        setModalPedidos(false);
      }
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [modalCep, modalPedidos]);

  const contagem = useMemo(() => {
    const c = {} as Record<Categoria, number>;
    CATEGORIAS.forEach((cat) => (c[cat] = PRODUTOS.filter((p) => p.categoria === cat).length));
    return c;
  }, []);

  const resultados = useMemo(() => {
    const q = termo.trim().toLowerCase();
    let lista = PRODUTOS.filter((p) => {
      if (categoria && p.categoria !== categoria) return false;
      if (q && !`${p.titulo} ${p.categoria}`.toLowerCase().includes(q)) return false;
      if (freteGratis && !p.freteGratis) return false;
      if (p.avaliacao < minAvaliacao) return false;
      if (faixa !== null && (p.preco < FAIXAS_PRECO[faixa].min || p.preco >= FAIXAS_PRECO[faixa].max)) return false;
      if ((apenasOfertas || visao === 'ofertas') && !p.precoAntigo) return false;
      if (visao === 'vendidos' && p.selo !== 'Mais Vendido') return false;
      return true;
    });
    lista = [...lista];
    if (ordenacao === 'menor') lista.sort((a, b) => a.preco - b.preco);
    if (ordenacao === 'maior') lista.sort((a, b) => b.preco - a.preco);
    if (ordenacao === 'avaliacao') lista.sort((a, b) => b.avaliacao - a.avaliacao || b.numAvaliacoes - a.numAvaliacoes);
    return lista;
  }, [termo, categoria, freteGratis, minAvaliacao, faixa, apenasOfertas, visao, ordenacao]);

  const buscar = (e: FormEvent) => {
    e.preventDefault();
    setTermo(termoDigitado);
    setCategoria(deptoBusca === 'Todos' ? null : deptoBusca);
  };

  const limparFiltros = () => {
    setCategoria(null);
    setVisao('todos');
    setFreteGratis(false);
    setMinAvaliacao(0);
    setFaixa(null);
    setApenasOfertas(false);
    setTermo('');
    setTermoDigitado('');
    setDeptoBusca('Todos');
    setOrdenacao('destaque');
  };

  const escolherCategoria = (cat: Categoria | null) => {
    setCategoria(cat);
    setDeptoBusca(cat ?? 'Todos');
  };

  const salvarCep = (e: FormEvent) => {
    e.preventDefault();
    const digitos = cepDigitado.replace(/\D/g, '');
    if (digitos.length !== 8) {
      setCepErro('Informe um CEP com 8 dígitos.');
      return;
    }
    const novo = formatarCep(digitos);
    setCep(novo);
    gravarStorage(CHAVE_CEP, novo);
    setCepErro('');
    setModalCep(false);
  };

  const pedidos: Pedido[] = usuario ? pedidosDe(usuario.email) : [];

  const classeSubnav = (ativo: boolean) =>
    `px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition focus:outline-none focus:ring-2 focus:ring-amber-400 ${
      ativo ? 'bg-amber-400 text-slate-950 font-semibold' : 'text-slate-200 hover:bg-slate-800'
    }`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* ===== BARRA PRINCIPAL ===== */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-3">
          <Link
            to="/loja"
            aria-label="FastBuy — página inicial da loja"
            className="flex items-center gap-2 rounded-lg p-1 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <img src="/logo.webp" alt="FastBuy" width={240} height={80} decoding="async" className="h-9 w-auto" />
          </Link>

          <button
            onClick={() => {
              setCepDigitado('');
              setCepErro('');
              setModalCep(true);
            }}
            className="flex items-center gap-1.5 text-left rounded-lg px-2 py-1 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            aria-label={`Alterar endereço de entrega. Enviar para São Paulo ${cep}`}
          >
            <MapPin className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <span className="hidden sm:block leading-tight">
              <span className="block text-[11px] text-slate-400">Enviar para São Paulo</span>
              <span className="block text-sm font-semibold text-white">{cep}</span>
            </span>
          </button>

          <form
            onSubmit={buscar}
            role="search"
            className="order-last md:order-none w-full md:w-auto md:flex-1 flex rounded-lg overflow-hidden border border-slate-700 focus-within:ring-2 focus-within:ring-amber-400"
          >
            <label htmlFor="busca-depto" className="sr-only">
              Departamento
            </label>
            <select
              id="busca-depto"
              value={deptoBusca}
              onChange={(e) => setDeptoBusca(e.target.value as 'Todos' | Categoria)}
              className="bg-slate-800 text-slate-200 text-xs px-2 max-w-[9.5rem] border-r border-slate-700 focus:outline-none"
            >
              <option value="Todos">Todos</option>
              {CATEGORIAS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <label htmlFor="busca-termo" className="sr-only">
              Buscar produtos na FastBuy
            </label>
            <input
              id="busca-termo"
              type="search"
              value={termoDigitado}
              onChange={(e) => setTermoDigitado(e.target.value)}
              placeholder="Buscar na FastBuy"
              className="flex-1 min-w-0 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 focus:outline-none focus:bg-amber-300"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Conta */}
          <div className="relative ml-auto md:ml-0" ref={contaRef}>
            {usuario ? (
              <>
                <button
                  onClick={() => setMenuConta((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={menuConta}
                  className="text-left rounded-lg px-2 py-1 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <span className="block text-[11px] text-slate-400">Olá, {usuario.nome.split(' ')[0]}</span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-white">
                    Contas e Listas <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
                {menuConta && (
                  <div role="menu" className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 z-50">
                    <button
                      role="menuitem"
                      onClick={() => {
                        setMenuConta(false);
                        setModalPedidos(true);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-100 hover:bg-slate-800 focus:outline-none focus:bg-slate-800"
                    >
                      Meus Pedidos
                    </button>
                    <button
                      role="menuitem"
                      onClick={() => {
                        setMenuConta(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-100 hover:bg-slate-800 focus:outline-none focus:bg-slate-800"
                    >
                      Sair
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                to="/login"
                state={{ from: '/loja' }}
                className="block rounded-lg px-2 py-1 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <span className="block text-[11px] text-slate-400">Olá, Faça seu login</span>
                <span className="flex items-center gap-1 text-sm font-semibold text-white">
                  Contas e Listas <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>

          <button
            onClick={() => setModalPedidos(true)}
            className="text-left rounded-lg px-2 py-1 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400 hidden sm:block"
          >
            <span className="block text-[11px] text-slate-400">Devoluções</span>
            <span className="block text-sm font-semibold text-white">e Pedidos</span>
          </button>

          <button
            onClick={abrir}
            aria-label={`Abrir carrinho. ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`}
            className="relative flex items-center gap-1 rounded-lg px-2 py-1 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <ShoppingCart className="w-7 h-7 text-white" aria-hidden="true" />
            <span className="absolute -top-1 left-6 min-w-[1.25rem] h-5 px-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center">
              {totalItens}
            </span>
            <span className="hidden sm:block text-sm font-semibold text-white ml-1">Carrinho</span>
          </button>
        </div>

        {/* ===== SUB-BARRA ===== */}
        <nav aria-label="Categorias da loja" className="bg-slate-800/70 border-t border-slate-800">
          <div className="max-w-[1440px] mx-auto px-4 py-1.5 flex items-center gap-1 overflow-x-auto">
            <button
              onClick={limparFiltros}
              className={classeSubnav(!categoria && visao === 'todos' && !termo)}
              aria-current={!categoria && visao === 'todos' && !termo ? 'true' : undefined}
            >
              Todos
            </button>
            <button
              onClick={() => {
                escolherCategoria(null);
                setVisao('ofertas');
              }}
              className={classeSubnav(visao === 'ofertas')}
              aria-current={visao === 'ofertas' ? 'true' : undefined}
            >
              Ofertas do Dia
            </button>
            <button
              onClick={() => {
                escolherCategoria(null);
                setVisao('vendidos');
              }}
              className={classeSubnav(visao === 'vendidos')}
              aria-current={visao === 'vendidos' ? 'true' : undefined}
            >
              Mais Vendidos
            </button>
            {(
              [
                ['Computadores', 'Computadores'],
                ['Segurança & Acesso', 'Segurança & Acesso'],
                ['Automação Comercial', 'Automação & Rede'],
              ] as [string, Categoria][]
            ).map(([rotulo, cat]) => (
              <button
                key={rotulo}
                onClick={() => {
                  setVisao('todos');
                  escolherCategoria(cat);
                }}
                className={classeSubnav(categoria === cat)}
                aria-current={categoria === cat ? 'true' : undefined}
              >
                {rotulo}
              </button>
            ))}
            <Link
              to="/"
              className="ml-auto px-3 py-1.5 rounded-md text-sm whitespace-nowrap text-amber-400 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              Voltar ao Site Institucional
            </Link>
          </div>
        </nav>
      </header>

      {/* ===== BARRA DE RESULTADOS ===== */}
      <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <p className="text-sm text-slate-300" aria-live="polite">
          {resultados.length === 0 ? 'Nenhum resultado encontrado' : `1–${resultados.length} de mais de 120 resultados`}
          {termo && (
            <>
              {' '}
              para <strong className="text-amber-400">“{termo}”</strong>
            </>
          )}
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="ordenar" className="text-sm text-slate-300">
            Classificar por:
          </label>
          <select
            id="ordenar"
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value as Ordenacao)}
            className="bg-slate-900 border border-slate-700 rounded-lg text-sm px-2 py-1.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="destaque">Em destaque</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="avaliacao">Melhor avaliação</option>
          </select>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8">
        {/* ===== SIDEBAR ===== */}
        <aside aria-label="Filtros" className="space-y-6">
          <section>
            <h2 className="text-sm font-bold text-white mb-2">Elegível a Frete Grátis</h2>
            <label htmlFor="f-frete" className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
              <input id="f-frete" type="checkbox" checked={freteGratis} onChange={(e) => setFreteGratis(e.target.checked)} className="accent-amber-400 w-4 h-4" />
              Frete GRÁTIS em envios pelo FastBuy
            </label>
          </section>

          <section>
            <h2 className="text-sm font-bold text-white mb-2">Departamento</h2>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => escolherCategoria(null)}
                  aria-current={!categoria ? 'true' : undefined}
                  className={`text-sm text-left w-full rounded px-1 py-0.5 focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                    !categoria ? 'font-bold text-amber-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Todos os departamentos ({PRODUTOS.length})
                </button>
              </li>
              {CATEGORIAS.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => escolherCategoria(cat)}
                    aria-current={categoria === cat ? 'true' : undefined}
                    className={`text-sm text-left w-full rounded px-1 py-0.5 focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                      categoria === cat ? 'font-bold text-amber-400' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat} ({contagem[cat]})
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <fieldset>
            <legend className="text-sm font-bold text-white mb-2">Avaliações de Clientes</legend>
            <div className="space-y-1">
              {[4, 3, 2, 1].map((n) => (
                <label key={n} htmlFor={`aval-${n}`} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    id={`aval-${n}`}
                    type="radio"
                    name="avaliacao"
                    checked={minAvaliacao === n}
                    onChange={() => setMinAvaliacao(n)}
                    className="accent-amber-400"
                  />
                  <span className="text-amber-400" aria-hidden="true">
                    {'★'.repeat(n)}
                    <span className="text-slate-600">{'☆'.repeat(5 - n)}</span>
                  </span>
                  <span>{n} {n === 1 ? 'estrela' : 'estrelas'} ou mais</span>
                </label>
              ))}
              {minAvaliacao > 0 && (
                <button onClick={() => setMinAvaliacao(0)} className="text-xs text-sky-400 hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 rounded">
                  Limpar avaliação
                </button>
              )}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-bold text-white mb-2">Preço</legend>
            <div className="space-y-1">
              {FAIXAS_PRECO.map((f, i) => (
                <label key={f.rotulo} htmlFor={`preco-${i}`} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                  <input id={`preco-${i}`} type="radio" name="preco" checked={faixa === i} onChange={() => setFaixa(i)} className="accent-amber-400" />
                  {f.rotulo}
                </label>
              ))}
              {faixa !== null && (
                <button onClick={() => setFaixa(null)} className="text-xs text-sky-400 hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 rounded">
                  Limpar preço
                </button>
              )}
            </div>
          </fieldset>

          <section>
            <h2 className="text-sm font-bold text-white mb-2">Ofertas e Descontos</h2>
            <label htmlFor="f-ofertas" className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
              <input id="f-ofertas" type="checkbox" checked={apenasOfertas} onChange={(e) => setApenasOfertas(e.target.checked)} className="accent-amber-400 w-4 h-4" />
              Apenas itens em oferta
            </label>
          </section>
        </aside>

        {/* ===== GRADE ===== */}
        <main>
          {resultados.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <Package className="w-12 h-12 mx-auto mb-3 text-slate-600" aria-hidden="true" />
              <p>Nenhum produto corresponde aos filtros selecionados.</p>
              <button onClick={limparFiltros} className="mt-4 px-5 py-2 rounded-full bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300">
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
              {resultados.map((p) => (
                <CardProduto
                  key={p.id}
                  produto={p}
                  dataEntrega={dataEntrega}
                  adicionado={adicionadoId === p.id}
                  aoAdicionar={() => {
                    adicionar(p.id);
                    setAdicionadoId(p.id);
                  }}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ===== MODAL CEP ===== */}
      {modalCep && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setModalCep(false)} aria-hidden="true" />
          <form
            onSubmit={salvarCep}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-cep"
            className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl"
          >
            <button type="button" onClick={() => setModalCep(false)} aria-label="Fechar" className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400">
              <X className="w-5 h-5" />
            </button>
            <h2 id="titulo-cep" className="text-lg font-bold text-white">
              Escolha seu local de entrega
            </h2>
            <p className="text-sm text-slate-400 mt-1">CEP atual: {cep} (fictício)</p>
            <label htmlFor="cep-input" className="block text-sm text-slate-200 mt-4 mb-1">
              Novo CEP
            </label>
            <input
              id="cep-input"
              type="text"
              inputMode="numeric"
              autoFocus
              value={cepDigitado}
              onChange={(e) => setCepDigitado(formatarCep(e.target.value))}
              placeholder="00000-000"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            />
            {cepErro && (
              <p role="alert" className="text-sm text-red-400 mt-2">
                {cepErro}
              </p>
            )}
            <button type="submit" className="mt-4 w-full py-2.5 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300">
              Atualizar
            </button>
          </form>
        </div>
      )}

      {/* ===== MODAL PEDIDOS ===== */}
      {modalPedidos && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setModalPedidos(false)} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-pedidos"
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl"
          >
            <button onClick={() => setModalPedidos(false)} aria-label="Fechar" className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400">
              <X className="w-5 h-5" />
            </button>
            <h2 id="titulo-pedidos" className="text-lg font-bold text-white">
              Devoluções e Pedidos
            </h2>
            {!usuario ? (
              <div className="py-8 text-center text-sm text-slate-300">
                <p>Faça login para ver seus pedidos.</p>
                <Link to="/login" state={{ from: '/loja' }} className="inline-block mt-4 px-5 py-2 rounded-full bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300">
                  Fazer login
                </Link>
              </div>
            ) : pedidos.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">Você ainda não fez nenhum pedido.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {pedidos.map((pd) => (
                  <li key={pd.id} className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 text-sm">
                    <div className="flex justify-between gap-2">
                      <strong className="text-amber-400">{pd.id}</strong>
                      <span className="text-slate-400">{new Date(pd.data).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <ul className="mt-2 text-slate-300 space-y-0.5">
                      {pd.itens.map((it) => (
                        <li key={it.id} className="line-clamp-1">
                          {it.quantidade}× {it.titulo}
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between mt-2 text-slate-200">
                      <span className="text-emerald-400">{pd.status}</span>
                      <strong>{formatarBRL(pd.total)}</strong>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Loja;
