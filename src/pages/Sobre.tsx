import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Calendar, 
  ArrowRight, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Store,
  Globe2,
  Heart,
  Quote,
  TrendingUp,
  Smile,
  Leaf,
  Zap
} from 'lucide-react';

interface ImageCarouselProps {
  images: string[];
  altText: string;
  badgeText?: string;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, altText, badgeText }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-full group overflow-hidden bg-[#05111D]">
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        >
          <img loading="lazy" decoding="async" width={1280} height={853}
            src={img}
            alt={`${altText} - foto ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      ))}

      {badgeText && (
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-md bg-[#05111D]/80 text-amber-400 border border-amber-400/30 backdrop-blur-md tracking-wider">
            {badgeText}
          </span>
        </div>
      )}

      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#05111D]/80 text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-400 hover:text-slate-900 z-20"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#05111D]/80 text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-400 hover:text-slate-900 z-20"
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
};

export const Sobre: React.FC = () => {
  const sedesHero = [
    { nome: 'SÃO PAULO', url: '/filiais/sao_paulo/fora.webp' },
    { nome: 'RIO DE JANEIRO', url: '/filiais/rj/fora.webp' },
    { nome: 'BELO HORIZONTE', url: '/filiais/belo_horizonte/fora.webp' },
    { nome: 'CURITIBA', url: '/filiais/curitiba/fora.webp' },
  ];

  const [heroIndex, setHeroIndex] = useState(0);

  const prevHeroSlide = () => {
    setHeroIndex((prev) => (prev === 0 ? sedesHero.length - 1 : prev - 1));
  };

  const nextHeroSlide = () => {
    setHeroIndex((prev) => (prev === sedesHero.length - 1 ? 0 : prev + 1));
  };

  const unidades = [
    {
      cidade: 'São Paulo (SP)',
      tipo: 'MATRIZ',
      subtitulo: 'Nossa unidade principal.',
      colaboradores: 118,
      imagens: [
        '/filiais/sao_paulo/fora.webp',
        '/filiais/sao_paulo/aereo.webp',
        '/filiais/sao_paulo/caixa.webp',
        '/filiais/sao_paulo/corredor.webp',
      ],
    },
    {
      cidade: 'Belo Horizonte (MG)',
      tipo: 'FILIAL',
      subtitulo: 'Atendimento de excelência.',
      colaboradores: 75,
      imagens: [
        '/filiais/belo_horizonte/fora.webp',
        '/filiais/belo_horizonte/aereo.webp',
        '/filiais/belo_horizonte/caixa.webp',
        '/filiais/belo_horizonte/corredor.webp',
      ],
    },
    {
      cidade: 'Curitiba (PR)',
      tipo: 'FILIAL',
      subtitulo: 'Cada vez mais perto de você.',
      colaboradores: 76,
      imagens: [
        '/filiais/curitiba/fora.webp',
        '/filiais/curitiba/aereo.webp',
        '/filiais/curitiba/caixa.webp',
        '/filiais/curitiba/corredor.webp',
      ],
    },
    {
      cidade: 'Rio de Janeiro (RJ)',
      tipo: 'FILIAL',
      subtitulo: 'Crescendo com o Brasil.',
      colaboradores: 41,
      imagens: [
        '/filiais/rj/fora.webp',
        '/filiais/rj/aereo.webp',
        '/filiais/rj/caixa.webp',
        '/filiais/rj/corredores.webp',
      ],
    },
  ];

  return (
    <div className="bg-[#05111D] text-slate-100 min-h-screen font-sans selection:bg-amber-400 selection:text-slate-900 scroll-smooth">
      
      {/* Importação da fonte manuscrita Caveat */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap');
          
          .font-handwriting {
            font-family: 'Caveat', cursive;
          }
        `}
      </style>

      {/* 1. HERO SECTION REFORMULADA */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#05111D]">
        <div className="w-full min-h-[620px] grid grid-cols-1 lg:grid-cols-12 relative">
          
          {/* Conteúdo Esquerda */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6 z-20 bg-[#05111D] max-w-[720px] lg:ml-auto w-full">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              SOBRE A NOSSA REDE
            </span>
            
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Mais que varejo,<br />
              <span className="font-handwriting text-5xl sm:text-7xl text-amber-400 font-bold block leading-none pt-2">
                somos pessoas em movimento
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Desde 2009, transformamos a maneira de fazer compras, unindo tecnologia, variedade e um atendimento próximo para facilitar a vida dos nossos clientes todos os dias.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#nossa-historia"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-6 py-3.5 rounded-lg text-xs tracking-wider uppercase transition-all shadow-md active:scale-95"
              >
                <span>Nossa História</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#nossas-unidades"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-amber-400/10 hover:border-amber-400/50 text-white font-bold px-6 py-3.5 rounded-lg border border-slate-700 text-xs tracking-wider uppercase transition-all active:scale-95"
              >
                Nossas Lojas
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Confiança que cresce com você.</span>
            </div>

            {/* Pilares reposicionados no rodapé da coluna esquerda */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Store, label: 'VARIEDADE' },
                { icon: Users, label: 'ATENDIMENTO DE VERDADE' },
                { icon: Globe2, label: 'TECNOLOGIA' },
                { icon: TrendingUp, label: 'CRESCIMENTO SUSTENTÁVEL' },
              ].map((pilar, i) => (
                <div key={i} className="flex flex-col items-start space-y-1.5 opacity-85 hover:opacity-100 transition">
                  <pilar.icon className="w-5 h-5 text-amber-400" />
                  <span className="text-[10px] font-extrabold text-slate-300 tracking-wider uppercase leading-tight">
                    {pilar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Container da Imagem à Direita */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-full w-full overflow-hidden group">
            <div 
              className="w-full h-full relative"
              style={{
                clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%)'
              }}
            >
              {sedesHero.map((s, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === heroIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'
                  }`}
                >
                  <img loading="lazy" decoding="async" width={1280} height={853} 
                    src={s.url} 
                    alt={`Sede ${s.nome}`} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ))}
              
              <div className="absolute inset-0 bg-gradient-to-r from-[#05111D] via-transparent to-transparent opacity-60 pointer-events-none" />

              {/* Botões de Navegação do Hero */}
              <button
                onClick={prevHeroSlide}
                className="absolute left-12 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-[#05111D]/80 text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-400 hover:text-slate-900 z-20"
                aria-label="Sede anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextHeroSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-[#05111D]/80 text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-400 hover:text-slate-900 z-20"
                aria-label="Próxima sede"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Badge SEDE {NOME} */}
              <div className="absolute bottom-6 right-8 z-20 pointer-events-none">
                <span className="text-xs font-black uppercase px-4 py-2 rounded-lg bg-[#05111D]/85 text-amber-400 border border-amber-400/30 backdrop-blur-md tracking-widest shadow-xl">
                  SEDE {sedesHero[heroIndex].nome}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. BARRA DE MÉTRICAS */}
      <section className="bg-[#081827] border-b border-slate-800 py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 justify-items-center">
          {[
            { icon: Calendar, val: '2009', label: 'ANO DE FUNDAÇÃO' },
            { icon: Users, val: '310+', label: 'COLABORADORES' },
            { icon: Store, val: '4', label: 'LOJAS EM OPERAÇÃO' },
            { icon: TrendingUp, val: 'B2C', label: 'FOCO NO CLIENTE' },
          ].map((m, i) => (
            <div key={i} className="flex items-center gap-4 w-full justify-start sm:justify-center">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <m.icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black text-white tracking-tight block leading-none mb-1">
                  {m.val}
                </span>
                <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">
                  {m.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. A EVOLUÇÃO DO NOSSO NEGÓCIO */}
      <section className="py-20 px-6 max-w-[1440px] mx-auto border-b border-slate-800/80">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-black tracking-widest uppercase">
            TRAJETÓRIA & INOVAÇÃO
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            A Evolução do Nosso Negócio
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Do balcão local em 2009 à expansão física e digital em 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 - Retrô 2009 */}
          <div className="bg-[#081827] border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition flex flex-col justify-between">
            <div>
              <div className="relative h-52 overflow-hidden">
                <ImageCarousel 
                  images={[
                    '/epoca/retro/dentro.webp',
                    '/epoca/retro/fora.webp'
                  ]} 
                  altText="Como éramos em 2009" 
                  badgeText="RETRÔ - 2009"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Store className="w-4 h-4" />
                  <span>ORIGEM COMERCIAL</span>
                </div>
                <h3 className="text-xl font-bold text-white">Como Éramos em 2009</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Iniciamos como um ponto comercial físico focado no atendimento presencial de bairro, com catálogo restrito e processos manuais.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0 space-y-2 text-xs text-slate-300 border-t border-slate-800/60 mt-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                <span>Atendimento 100% presencial e regional</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                <span>Estoque reduzido e gestão manual</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Físico 2026 */}
          <div className="bg-[#081827] border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-400/50 transition flex flex-col justify-between">
            <div>
              <div className="relative h-52 overflow-hidden">
                <ImageCarousel 
                  images={[
                    '/epoca/fisica/fora.webp',
                    '/epoca/fisica/corredor.webp'
                  ]} 
                  altText="Lojas Físicas Hoje" 
                  badgeText="FÍSICO - 2026"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Building2 className="w-4 h-4" />
                  <span>REDE FÍSICA</span>
                </div>
                <h3 className="text-xl font-bold text-white">Lojas Físicas Hoje — 2026</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Unidades modernas e automatizadas atuando como centros de experiência e pontos avançados de distribuição regional.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0 space-y-2 text-xs text-slate-300 border-t border-slate-800/60 mt-4 pt-4">
              <div className="flex items-center gap-2 text-amber-400 font-medium">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Showrooms integrados com o sistema web</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400 font-medium">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Pontos estratégicos de retirada rápida</span>
              </div>
            </div>
          </div>

          {/* Card 3 - E-Commerce 2026 */}
          <div className="bg-[#081827] border border-amber-400/30 rounded-2xl overflow-hidden hover:border-amber-400 transition flex flex-col justify-between">
            <div>
              <div className="relative h-52 overflow-hidden">
                <ImageCarousel 
                  images={[
                    '/epoca/online/inicial.webp',
                    '/epoca/online/pagamento.webp'
                  ]} 
                  altText="Mercado Online" 
                  badgeText="E-COMMERCE - 2026"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Globe2 className="w-4 h-4" />
                  <span>PLATAFORMA DIGITAL</span>
                </div>
                <h3 className="text-xl font-bold text-white">Mercado Online — 2026</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Operação e-commerce de alta performance conectada via SD-WAN e infraestrutura com capacidade para entregas em tempo recorde.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0 space-y-2 text-xs text-slate-300 border-t border-slate-800/60 mt-4 pt-4">
              <div className="flex items-center gap-2 text-amber-400 font-medium">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Atendimento e vendas em todo o Brasil</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400 font-medium">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Processamento automatizado de pedidos</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. NOSSA HISTÓRIA & PROPÓSITO */}
      <section id="nossa-historia" className="py-20 px-6 max-w-[1440px] mx-auto scroll-mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              NOSSA HISTÓRIA
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              De uma ideia local<br />
              a uma rede em expansão
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              A FastBuy nasceu em 2009, iniciando sua trajetória no mercado de tecnologia e informática por meio de lojas físicas especializadas na venda de peças, componentes, acessórios e produtos eletrônicos.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Ao longo dos anos, acompanhamos a rápida evolução da tecnologia e as transformações no comportamento dos consumidores. Com o crescimento do mercado digital e do E-commerce, a FastBuy ampliou sua atuação e passou a levar sua experiência também para o ambiente online.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Hoje, a FastBuy atua tanto no varejo digital quanto no mercado de tecnologia e eletrônicos, oferecendo produtos como hardware, periféricos, acessórios, componentes e equipamentos tecnológicos.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed font-semibold text-amber-400">
              Desde 2009, a FastBuy evolui junto com a tecnologia, unindo experiência, inovação e o novo mundo digital.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl overflow-hidden border border-slate-800 bg-[#081827]">
            {/* Card com Foto e Quote */}
            <div className="relative min-h-[320px] sm:min-h-[380px] flex items-end p-8 sm:p-10 flex-1">
              <img loading="lazy" decoding="async" width={1280} height={853} 
                src="/epoca/fisica/corredor.webp" 
                alt="Corredor da Loja" 
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.45]"
              />
              <div className="relative z-10 space-y-3">
                <Quote className="w-10 h-10 text-amber-400 fill-amber-400/20" />
                <p className="text-xl sm:text-2xl font-black text-white leading-snug max-w-lg">
                  Facilitar o dia a dia das pessoas é o que nos move.
                </p>
                <div className="text-xs font-extrabold text-amber-400 uppercase tracking-widest pt-1">
                  DESDE 2009
                </div>
              </div>
            </div>

            {/* Faixa Inferior Amarela */}
            <div className="bg-amber-400 text-slate-950 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center border-t border-amber-500/20">
              {[
                { icon: Smile, title: 'CLIENTES MAIS SATISFEITOS' },
                { icon: Users, title: 'COMUNIDADES MAIS FORTES' },
                { icon: Leaf, title: 'UM FUTURO COM MAIS OPORTUNIDADES' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center sm:flex-col sm:items-start gap-3 sm:gap-2">
                  <item.icon className="w-6 h-6 text-slate-950 shrink-0" />
                  <h4 className="text-xs font-black tracking-wider uppercase leading-snug">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 5. VALORES E DIRETRIZES */}
      <section className="py-16 px-6 border-t border-slate-800/80 bg-[#05111D]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              NOSSOS VALORES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              O que nos guia todos os dias
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            {[
              { 
                icon: Heart, 
                title: 'Pessoas em primeiro lugar', 
                desc: 'Valorizamos nossos clientes, colaboradores e parceiros em cada decisão.' 
              },
              { 
                icon: ShieldCheck, 
                title: 'Ética e transparência', 
                desc: 'Relacionamentos sólidos, claros e fundamentados em confiança mútua.' 
              },
              { 
                icon: Sparkles, 
                title: 'Inovação constante', 
                desc: 'Evoluímos processos e infraestrutura para oferecer a melhor experiência.' 
              },
              { 
                icon: Leaf, 
                title: 'Crescimento sustentável', 
                desc: 'Gerando valor sustentável para o presente e para o amanhã.' 
              }
            ].map((v, i) => (
              <div key={i} className={`${i !== 0 ? 'sm:pl-8' : ''} pt-6 sm:pt-0 space-y-3`}>
                <v.icon className="w-7 h-7 text-amber-400" />
                <h3 className="text-base font-bold text-white">{v.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UNIDADES OPERACIONAIS */}
      <section id="nossas-unidades" className="py-20 px-6 border-t border-slate-800 bg-[#081827] scroll-mt-12">
        <div className="max-w-[1440px] mx-auto space-y-10">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 tracking-widest uppercase flex items-center gap-2">
                <MapPin className="w-4 h-4" /> NOSSAS UNIDADES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Sempre perto de você
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {unidades.map((u, index) => (
              <div 
                key={index}
                className="bg-[#05111D] border border-slate-800 rounded-xl overflow-hidden hover:border-amber-400/60 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-amber-400/5 hover:-translate-y-1"
              >
                <div>
                  <div className="h-44 relative">
                    <ImageCarousel 
                      images={u.imagens} 
                      altText={u.cidade} 
                      badgeText={u.tipo}
                    />
                  </div>
                  <div className="p-5 space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                      {u.cidade}
                    </h3>
                    <p className="text-xs text-slate-400">{u.subtitulo}</p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {u.colaboradores} colaboradores
                  </span>
                  <div className="w-8 h-8 rounded-full border border-amber-400/30 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all group-hover:scale-110">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. BANNER INFERIOR DE PROPÓSITO */}
      <section className="p-6 max-w-[1440px] mx-auto pb-20">
        <div className="relative rounded-2xl overflow-hidden border border-amber-400/30 min-h-[220px] flex items-center p-8 sm:p-12">
          <img loading="lazy" decoding="async" width={1280} height={853} 
            src="/epoca/fisica/fora.webp" 
            alt="Atendimento" 
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between w-full gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">
                NOSSO PROPÓSITO
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Fazer parte da sua jornada todos os dias.
              </h3>
            </div>
            <a
              href="#nossas-unidades"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-6 py-3.5 rounded-lg text-xs tracking-wider uppercase transition-all shrink-0 active:scale-95 shadow-lg"
            >
              Conheça nossas lojas <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Sobre;