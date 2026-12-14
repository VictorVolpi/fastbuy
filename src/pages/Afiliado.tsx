import React, { useState } from 'react';
import {
  Truck,
  Package,
  MapPin,
  Users,
  Headphones,
  CheckCircle2,
  ArrowRight,
  UserPlus,
  Percent,
  BarChart3,
  Share2,
  Plus,
  Minus,
  MessageCircle,
  Mail,
  Clock,
  DollarSign,
  TrendingUp,
  Handshake,
  ShieldCheck,
  Boxes,
  Zap,
  Sparkles,
  X,
  FileText,
  AlertCircle
} from 'lucide-react';

export const Afiliado: React.FC = () => {
  // Estado para controlar o FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Estados para controlar a abertura dos Modais
  const [showLogisticaModal, setShowLogisticaModal] = useState(false);
  const [showAfiliadoModal, setShowAfiliadoModal] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      question: "Como funciona o programa de afiliados?",
      answer: "Você se cadastra gratuitamente, recebe seu link exclusivo e ganha comissões a cada venda realizada através de suas indicações."
    },
    {
      question: "Qual o prazo de entrega?",
      answer: "O prazo varia de acordo com a região e o tipo de transporte escolhido, garantindo rastreamento em tempo real do pedido."
    },
    {
      question: "Quais transportadoras vocês utilizam?",
      answer: "Trabalhamos com uma rede de transportadoras parceiras homologadas e frota dedicada para garantir segurança e pontualidade."
    },
    {
      question: "Há custo para se tornar um afiliado?",
      answer: "Não, o cadastro é 100% gratuito e sem taxa de adesão ou mensalidades."
    }
  ];

  return (
    <div className="bg-[#020617] text-slate-100 min-h-screen font-sans selection:bg-amber-400 selection:text-slate-950 pb-20 overflow-hidden relative">
      {/* Importação da fonte estilo caligrafia/manuscrita idêntica ao design */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');
        .font-script {
          font-family: 'Caveat', cursive;
        }
      `}</style>

      {/* FUNDO GLOBAL INTENSO DE RAIOS E FEIXES AZUIS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Glows de Luz de Fundo Fortes */}
        <div className="absolute top-[-5%] left-[-10%] w-[70%] h-[50%] bg-sky-500/25 blur-[160px] rounded-full" />
        <div className="absolute top-[25%] right-[-10%] w-[60%] h-[50%] bg-cyan-400/25 blur-[170px] rounded-full" />
        <div className="absolute top-[60%] left-[-15%] w-[65%] h-[45%] bg-blue-600/20 blur-[180px] rounded-full" />
        <div className="absolute bottom-[-5%] right-[10%] w-[55%] h-[40%] bg-sky-400/20 blur-[150px] rounded-full" />

        {/* Raios / Feixes Geométrica SVG Reestruturados e Fortes */}
        <svg className="absolute inset-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="rayGradStrong1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="rayGradStrong2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#0e7490" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#164e63" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="rayGradGlow" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Polígonos de Feixes Diagonais */}
          <polygon points="0,0 750,0 250,1080 0,1080" fill="url(#rayGradStrong1)" />
          <polygon points="350,0 1250,0 750,1080 150,1080" fill="url(#rayGradStrong2)" />
          <polygon points="850,0 1920,0 1450,1080 700,1080" fill="url(#rayGradStrong1)" />
          <polygon points="1200,0 1920,0 1920,1080 1350,1080" fill="url(#rayGradStrong2)" />
          
          {/* Feixes Transversais Secundários */}
          <polygon points="0,300 1920,0 1920,200 0,600" fill="url(#rayGradGlow)" />
          <polygon points="0,700 1920,400 1920,550 0,900" fill="url(#rayGradGlow)" />
        </svg>

        {/* Grade Sutil para Estilo Tecnológico */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf80a_1px,transparent_1px),linear-gradient(to_bottom,#38bdf80a_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-sky-900/40 pt-12 pb-20 z-10">
        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Coluna Esquerda: Textos Hero */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-[11px] font-bold tracking-widest uppercase backdrop-blur-md">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>LOGÍSTICA SEM LIMITES & PERFORMANCE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight">
              Transportes & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 font-script text-6xl sm:text-8xl lg:text-9xl font-normal block -mt-2 drop-shadow-[0_4px_12px_rgba(251,191,36,0.2)]">
                Afiliados FastBuy
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Conectando tecnologia, pessoas e oportunidades em todo o Brasil. Entregas ultra rápidas, frota rastreada e parcerias lucrativas de alto desempenho.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button 
                onClick={() => setShowAfiliadoModal(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black px-7 py-4 rounded-xl text-xs sm:text-sm flex items-center gap-3 transition-all duration-300 shadow-[0_0_25px_rgba(251,191,36,0.35)] hover:shadow-[0_0_35px_rgba(251,191,36,0.5)] transform hover:-translate-y-0.5"
              >
                <span>Seja um Afiliado</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button 
                onClick={() => setShowLogisticaModal(true)}
                className="bg-slate-900/90 backdrop-blur-md hover:bg-slate-800 text-slate-200 border border-sky-500/30 font-bold px-7 py-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 transition shadow-lg shadow-sky-950/50 hover:border-sky-400"
              >
                <Truck className="w-4 h-4 text-sky-400" />
                <span>Conheça nossa Logística</span>
              </button>
            </div>
          </div>

          {/* Coluna Direita: Imagem do Caminhão + Anotações */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            
            {/* Glow Atrás da Imagem */}
            <div className="absolute inset-0 bg-sky-500/20 blur-2xl rounded-3xl" />

            {/* Imagem Ilustrativa / Container do Caminhão */}
            <div className="relative w-full max-w-lg rounded-3xl overflow-hidden border border-sky-500/30 bg-slate-900/60 p-2.5 shadow-[0_0_50px_rgba(56,189,248,0.2)] backdrop-blur-md group">
              <img decoding="async" width={1000} height={667}
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1000&auto=format&fit=crop"
                alt="Caminhão de Transporte FastBuy"
                className="w-full h-[360px] object-cover rounded-2xl opacity-85 group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/20" />
              
              {/* Logo e Texto sobre o Caminhão */}
              <div className="absolute bottom-6 left-6 flex items-center gap-2.5 bg-slate-950/80 backdrop-blur-md border border-sky-500/30 px-4 py-2 rounded-xl">
                <span className="text-lg font-black italic text-white tracking-wider">#FastBuy</span>
                <Truck className="w-5 h-5 text-amber-400" />
              </div>
            </div>

            {/* Anotação Manuscrita Topo */}
            <div className="absolute -top-6 right-6 text-amber-400 font-script text-3xl sm:text-4xl rotate-[-6deg] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] flex flex-col items-center">
              <span>O Brasil</span>
              <span className="text-white -mt-2">mais conectado</span>
            </div>

            {/* Badges do Lado Direito */}
            <div className="hidden sm:flex flex-col gap-3 absolute -right-4 top-1/2 -translate-y-1/2">
              <div className="bg-slate-950/90 border border-sky-500/40 backdrop-blur-md p-3 rounded-2xl flex items-center gap-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <div className="p-2 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-white block">MAIS</span>
                  <span className="text-[9px] text-sky-300 font-bold block -mt-0.5">AGILIDADE</span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-sky-500/40 backdrop-blur-md p-3 rounded-2xl flex items-center gap-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <div className="p-2 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-white block">MAIS</span>
                  <span className="text-[9px] text-sky-300 font-bold block -mt-0.5">SEGURANÇA</span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-sky-500/40 backdrop-blur-md p-3 rounded-2xl flex items-center gap-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <div className="p-2 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-white block">MAIS</span>
                  <span className="text-[9px] text-sky-300 font-bold block -mt-0.5">OPORTUNIDADES</span>
                </div>
              </div>
            </div>

            {/* Texto Manuscrito Topo Direita */}
            <div className="absolute top-2 right-2 sm:-right-6 text-amber-400 font-script text-2xl sm:text-3xl rotate-[8deg]">
              Mais que entregas,<br />
              <span className="text-white">oportunidades.</span>
            </div>

          </div>

        </div>

        {/* BARRA DE DESTAQUES / METRICAS */}
        <div className="max-w-[1440px] mx-auto px-6 mt-14 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            
            <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-4 rounded-2xl flex items-center gap-3.5 transition group">
              <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Entrega em todo Brasil</span>
                <span className="text-[10px] text-sky-300 block">Cobertura nacional</span>
              </div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-4 rounded-2xl flex items-center gap-3.5 transition group">
              <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Embalagens Protegidas</span>
                <span className="text-[10px] text-sky-300 block">Segurança garantida</span>
              </div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-4 rounded-2xl flex items-center gap-3.5 transition group">
              <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Rastreamento Live</span>
                <span className="text-[10px] text-sky-300 block">Acompanhe seu pedido</span>
              </div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-4 rounded-2xl flex items-center gap-3.5 transition group">
              <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Parcerias Lucrativas</span>
                <span className="text-[10px] text-sky-300 block">Seja um afiliado</span>
              </div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-4 rounded-2xl flex items-center gap-3.5 transition group col-span-2 md:col-span-1">
              <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Suporte Especializado</span>
                <span className="text-[10px] text-sky-300 block">Atendimento VIP</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. NOSSA LOGÍSTICA & PROGRAMA DE AFILIADOS */}
      <section className="max-w-[1440px] mx-auto px-6 py-20 border-b border-sky-900/40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card Esquerdo: NOSSA LOGÍSTICA */}
          <div className="bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-xl border border-sky-500/30 hover:border-sky-400/60 rounded-3xl p-7 sm:p-10 relative flex flex-col justify-between overflow-hidden shadow-2xl transition duration-300">
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-sky-500/10 blur-3xl rounded-full pointer-events-none" />

            <div>
              <span className="text-[11px] font-black tracking-widest uppercase text-sky-400 block mb-1">
                NOSSA LOGÍSTICA
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-script text-amber-400 mb-4">
                Entregas com rapidez e segurança
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mb-8">
                Trabalhamos com transportadoras parceiras e estrutura própria para garantir que seu pedido chegue com máxima segurança, pontualidade e integridade.
              </p>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-200 mb-10">
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Cobertura em 100% dos municípios brasileiros</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Rastreamento em tempo real via GPS/API</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Embalagens reforçadas e seguro total</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Suporte humanizado e ágil no pós-entrega</span>
                </li>
              </ul>
            </div>

            <div className="relative z-10">
              <button 
                onClick={() => setShowLogisticaModal(true)}
                className="bg-slate-900 hover:bg-slate-800 text-slate-100 border border-sky-500/40 text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl flex items-center gap-3 transition hover:border-sky-400 shadow-lg"
              >
                <span>Saiba mais sobre nossas entregas</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>

            {/* Ilustração de Caixas / Manuscrito */}
            <div className="absolute right-6 bottom-8 w-52 opacity-90 hidden sm:block pointer-events-none">
              <img loading="lazy" decoding="async" width={600} height={400}
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop"
                alt="Caixas de Entrega"
                className="rounded-2xl border border-sky-500/30 shadow-2xl object-cover h-36 w-full"
              />
              <div className="absolute -top-9 right-2 text-amber-400 font-script text-2xl rotate-[-8deg] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                Do nosso estoque até você!
              </div>
            </div>
          </div>

          {/* Card Direito: PROGRAMA DE AFILIADOS */}
          <div className="bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400/60 rounded-3xl p-7 sm:p-10 relative flex flex-col justify-between overflow-hidden shadow-2xl transition duration-300">
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />

            <div>
              <span className="text-[11px] font-black tracking-widest uppercase text-amber-400 block mb-1">
                PROGRAMA DE AFILIADOS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-script text-amber-400 mb-4">
                Ganhe mais com a FastBuy
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mb-8">
                Indique nossos produtos e receba comissões automáticas a cada venda. Painel completo, pagamentos pontuais e suporte exclusivo.
              </p>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-200 mb-10">
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <span>Cadastro 100% gratuito e aprovação rápida</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <Percent className="w-4 h-4" />
                  </div>
                  <span>Comissões altamente competitivas no mercado</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <span>Dashboard moderno com métricas em tempo real</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-amber-400/20 text-amber-400">
                    <Share2 className="w-4 h-4" />
                  </div>
                  <span>Kit completo de materiais para divulgação</span>
                </li>
              </ul>
            </div>

            <div className="relative z-10">
              <button 
                onClick={() => setShowAfiliadoModal(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs sm:text-sm font-black px-7 py-3.5 rounded-xl flex items-center gap-3 transition shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)]"
              >
                <span>Quero ser um afiliado</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Ilustração Mockup Celular Afiliado */}
            <div className="absolute right-6 bottom-6 w-48 bg-slate-950 border border-amber-500/40 rounded-2xl p-3.5 shadow-2xl hidden sm:block">
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800 pb-2 mb-2">
                <span className="font-bold text-white">#FastBuy Afiliados</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-[10px] text-slate-400">Comissões Acumuladas</div>
              <div className="text-lg font-black text-white mt-0.5">R$ 3.840,00</div>
              <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span>+24.5% este mês</span>
              </div>
              
              <div className="mt-3 pt-2 border-t border-slate-800">
                <div className="text-[10px] text-slate-400">Vendas Confirmadas</div>
                <div className="text-xs font-bold text-white">92 pedidos</div>
              </div>

              {/* Anotação Manuscrita Celular */}
              <div className="absolute -left-14 bottom-8 text-amber-400 font-script text-xl rotate-[-12deg] leading-tight text-right w-28 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                Transforme indicações em renda!
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. COMO FUNCIONA (PASSO A PASSO) */}
      <section className="max-w-[1440px] mx-auto px-6 py-20 border-b border-sky-900/40 relative z-10">
        <div className="mb-12 text-center sm:text-left">
          <span className="text-[11px] font-black tracking-widest uppercase text-amber-400 block mb-1">
            ETAPAS SIMPLIFICADAS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-script text-amber-400">
            Do pedido à entrega, de forma simples
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Passo 01 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-6 rounded-2xl relative transition group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-md">
                01
              </div>
              <Package className="w-6 h-6 text-sky-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">Pedido realizado</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              O cliente realiza a compra pelo link de afiliado ou diretamente na plataforma.
            </p>
          </div>

          {/* Passo 02 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-6 rounded-2xl relative transition group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-md">
                02
              </div>
              <Boxes className="w-6 h-6 text-sky-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">Separação e Embalagem</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Produto conferido, embalado com proteção especial e nota fiscal emitida.
            </p>
          </div>

          {/* Passo 03 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-6 rounded-2xl relative transition group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-md">
                03
              </div>
              <Truck className="w-6 h-6 text-sky-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">Transporte Expresso</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Coletado pela frota parceira com atualização de status em tempo real.
            </p>
          </div>

          {/* Passo 04 */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-6 rounded-2xl relative transition group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-md">
                04
              </div>
              <MapPin className="w-6 h-6 text-sky-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">Entrega Concluída</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Produto entregue no destino final com confirmação e comissão liberada.
            </p>

            {/* Anotação Manuscrita Passo 4 */}
            <div className="absolute -right-4 -top-10 text-amber-400 font-script text-3xl rotate-[12deg] hidden lg:block drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Simples<br />Seguro<br />Rápido
            </div>
          </div>

        </div>
      </section>

      {/* 4. VANTAGENS DE SER NOSSO AFILIADO */}
      <section className="max-w-[1440px] mx-auto px-6 py-20 border-b border-sky-900/40 relative z-10">
        <div className="mb-12">
          <span className="text-[11px] font-black tracking-widest uppercase text-amber-400 block mb-1">
            POR QUE FAZER PARTE?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Vantagens de ser nosso afiliado
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/60 p-6 rounded-2xl flex items-start gap-4 transition group">
            <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1.5">Renda Extra Recorrente</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Ganhe comissões atrativas em todas as vendas indicadas através do seu link.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/60 p-6 rounded-2xl flex items-start gap-4 transition group">
            <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1.5">Crescimento Escalonável</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Aumente seus ganhos continuamente utilizando nossas ferramentas de marketing.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/60 p-6 rounded-2xl flex items-start gap-4 transition group">
            <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
              <Handshake className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1.5">Parceria Sólida</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Trabalhe alinhado a uma marca consolidada e highly respeitada no mercado.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/60 p-6 rounded-2xl flex items-start gap-4 transition group">
            <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1.5">Zero Investimento</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Cadastre-se gratuitamente sem taxas iniciais ou mensalidades de adesão.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. VAMOS CRESCER JUNTOS? BANNER */}
      <section className="max-w-[1440px] mx-auto px-6 py-16 relative z-10">
        <div className="relative rounded-3xl border border-sky-500/40 overflow-hidden bg-slate-900/80 p-8 sm:p-14 shadow-[0_0_50px_rgba(56,189,248,0.15)] backdrop-blur-md">
          
          {/* Background do Banner com Imagem e Gradiente */}
          <div className="absolute inset-0 z-0">
            <img loading="lazy" decoding="async" width={1200} height={800}
              src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop"
              alt="Caminhões na estrada"
              className="w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-transparent" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <h2 className="text-4xl sm:text-6xl font-black text-white font-script text-amber-400">
                Vamos crescer juntos?
              </h2>

              <p className="text-xs sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Seja no transporte, na indicação de produtos ou como parceiro estratégico de negócios, a FastBuy está sempre em movimento acelerado com você.
              </p>

              <div className="pt-3">
                <button className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs sm:text-sm font-black px-8 py-4 rounded-xl flex items-center gap-3 transition shadow-[0_0_25px_rgba(251,191,36,0.35)] hover:shadow-[0_0_35px_rgba(251,191,36,0.5)]">
                  <span>Fale com nossa equipe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Logo Lado Direito do Banner */}
            <div className="lg:col-span-4 flex flex-col items-end justify-center border-l border-sky-500/30 pl-8 hidden lg:flex">
              <div className="flex items-center gap-2.5 text-3xl font-black italic text-white mb-4">
                <span>#FastBuy</span>
                <Truck className="w-7 h-7 text-amber-400" />
              </div>

              <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest text-right space-y-1.5">
                <div>TECNOLOGIA</div>
                <div>PESSOAS</div>
                <div>RESULTADOS</div>
                <div className="text-amber-400 font-black">SEMPRE EM MOVIMENTO</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. FAQ & PRECISA DE AJUDA */}
      <section className="max-w-[1440px] mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* FAQ Accordion (Esquerda) */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span>Perguntas Frequentes</span>
            </h3>

            <div className="space-y-3">
              {faqData.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/40 rounded-2xl overflow-hidden transition"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 sm:p-5 text-left text-xs sm:text-sm font-bold text-white flex items-center justify-between hover:text-amber-400 transition"
                  >
                    <span>{item.question}</span>
                    {openFaq === index ? (
                      <Minus className="w-4 h-4 text-amber-400 shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-sky-900/40 pt-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Precisa de ajuda Card (Direita) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-xl border border-sky-500/30 rounded-3xl p-7 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="space-y-5 relative z-10">
              <div className="p-3.5 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 w-fit">
                <Headphones className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-white">Precisa de ajuda?</h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Fale diretamente com o nosso time de suporte especializado e tire todas as suas dúvidas sobre entregas, parcerias e programa de afiliados.
              </p>

              <button className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs sm:text-sm font-black px-6 py-3.5 rounded-xl flex items-center gap-3 transition shadow-[0_0_20px_rgba(251,191,36,0.3)]">
                <span>Entrar em contato</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Contato Rápido no Rodapé do Card */}
            <div className="mt-10 pt-5 border-t border-sky-900/50 flex flex-wrap items-center gap-5 text-xs text-slate-300 relative z-10">
              <div className="flex items-center gap-2 hover:text-white transition cursor-pointer">
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </div>

              <div className="flex items-center gap-2 hover:text-white transition cursor-pointer">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>E-mail</span>
              </div>

              <div className="flex items-center gap-2 hover:text-white transition cursor-pointer">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>Atendimento 24/7</span>
              </div>
            </div>

            {/* Anotação Manuscrita Conte com a Gente */}
            <div className="absolute right-6 bottom-16 text-amber-400 font-script text-3xl rotate-[-10deg] hidden sm:block drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Conte <br />
              <span className="text-white">com a gente!</span>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          MODAL 1: NOSSA LOGÍSTICA (PARCEIRO TRANSPORTADOR)
          ========================================== */}
      {showLogisticaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-sky-500/40 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-slate-100">
            {/* Botão Fechar */}
            <button 
              onClick={() => setShowLogisticaModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabeçalho Modal */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase text-sky-400 block">CADASTRO DE LOGÍSTICA</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">Como ser um Transportador Parceiro</h3>
              </div>
            </div>

            {/* Requisitos Mínimos */}
            <div className="bg-slate-950/60 border border-sky-500/20 rounded-2xl p-5 mb-6">
              <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4" />
                Requisitos Mínimos
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  CNPJ ativo no segmento de transportes (RNTRC)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Veículo próprio ou frota em bom estado
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Seguro de carga ativo (RRCT-C)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Smartphone com Android/iOS para o App do Motorista
                </li>
              </ul>
            </div>

            {/* Passo a Passo */}
            <div className="space-y-4 mb-8">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-400" />
                Passo a Passo para Cadastro
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <span className="text-amber-400 font-black text-xs block mb-1">PASSO 01</span>
                  <h5 className="text-xs font-bold text-white mb-1">Preenchimento de Dados</h5>
                  <p className="text-[11px] text-slate-400">Envie o formulário de cadastro com dados da empresa e documentação do veículo.</p>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <span className="text-amber-400 font-black text-xs block mb-1">PASSO 02</span>
                  <h5 className="text-xs font-bold text-white mb-1">Análise Documental</h5>
                  <p className="text-[11px] text-slate-400">Nossa equipe valida suas certidões e a aptidão operacional em até 48h úteis.</p>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <span className="text-amber-400 font-black text-xs block mb-1">PASSO 03</span>
                  <h5 className="text-xs font-bold text-white mb-1">Integração e Rotas</h5>
                  <p className="text-[11px] text-slate-400">Acesse nosso app de rotas, aceite manifestos de carga e comece a rodar.</p>
                </div>
              </div>
            </div>

            {/* Ações */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button 
                onClick={() => setShowLogisticaModal(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition"
              >
                Fechar
              </button>
              <button className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition">
                <span>Iniciar Cadastro de Transportador</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 2: AFILIADO DE DIVULGAÇÃO
          ========================================== */}
      {showAfiliadoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-slate-100">
            {/* Botão Fechar */}
            <button 
              onClick={() => setShowAfiliadoModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabeçalho Modal */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20">
                <UserPlus className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase text-amber-400 block">PROGRAMA DE PARCEIROS</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">Como ser um Afiliado de Divulgação</h3>
              </div>
            </div>

            {/* Requisitos Mínimos */}
            <div className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-5 mb-6">
              <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4" />
                Requisitos Mínimos
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  Ser maior de 18 anos ou emancipado
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  CPF ou CNPJ regularizado junto à Receita
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  Conta bancária ou Chave Pix com mesma titularidade
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  Perfil em redes sociais ou canal de divulgação
                </li>
              </ul>
            </div>

            {/* Passo a Passo */}
            <div className="space-y-4 mb-8">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                Passo a Passo para Começar
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <span className="text-sky-400 font-black text-xs block mb-1">PASSO 01</span>
                  <h5 className="text-xs font-bold text-white mb-1">Criar Conta Grátis</h5>
                  <p className="text-[11px] text-slate-400">Preencha seus dados básicos de contato e dados de pagamento das comissões.</p>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <span className="text-sky-400 font-black text-xs block mb-1">PASSO 02</span>
                  <h5 className="text-xs font-bold text-white mb-1">Obter seu Link</h5>
                  <p className="text-[11px] text-slate-400">Acesse o painel e gere seus links exclusivos de rastreamento de ofertas.</p>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <span className="text-sky-400 font-black text-xs block mb-1">PASSO 03</span>
                  <h5 className="text-xs font-bold text-white mb-1">Divulgar e Lucrar</h5>
                  <p className="text-[11px] text-slate-400">Compartilhe com seu público e receba comissões diretas a cada venda efetuada.</p>
                </div>
              </div>
            </div>

            {/* Ações */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button 
                onClick={() => setShowAfiliadoModal(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition"
              >
                Fechar
              </button>
              <button className="w-full sm:w-auto bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition">
                <span>Criar Minha Conta de Afiliado</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Afiliado;