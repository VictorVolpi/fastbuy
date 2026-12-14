import React, { useState, useRef, useEffect } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Network, 
  Settings, 
  CloudLightning, 
  Clock, 
  ArrowRight, 
  AlertTriangle, 
  TrendingUp, 
  Sliders, 
  Server, 
  Lock, 
  Play, 
  Pause,
  Store, 
  Layers, 
  Boxes,
  Move,
  RotateCcw,
  Zap,
  CheckCircle2,
  Cpu,
  RefreshCw,
  Cloud,
  Calendar,
  Terminal,
  Shield
} from 'lucide-react';

// Tipos para a topologia interativa
interface NetworkNode {
  id: string;
  label: string;
  sublabel?: string;
  type: 'router' | 'switch' | 'pc' | 'printer' | 'cloud' | 'firewall';
  x: number;
  y: number;
}

interface NetworkConnection {
  from: string;
  to: string;
}

const INITIAL_NODES: NetworkNode[] = [
  { id: 'cloud', label: 'Internet / Cloud', type: 'cloud', x: 350, y: 30 },
  { id: 'firewall', label: 'Firewall / Security', type: 'firewall', x: 350, y: 110 },
  { id: 'router1', label: 'Router Central (R1)', sublabel: 'HSRP', type: 'router', x: 350, y: 190 },
  
  // Lado Esquerdo
  { id: 'switch1', label: 'Switch 0', sublabel: '2950-24', type: 'switch', x: 180, y: 270 },
  { id: 'pc0', label: 'PC0', type: 'pc', x: 80, y: 210 },
  { id: 'pc1', label: 'PC1', type: 'pc', x: 80, y: 340 },
  { id: 'pc2', label: 'PC2', type: 'pc', x: 180, y: 160 },
  { id: 'pc3', label: 'PC3', type: 'pc', x: 260, y: 340 },
  { id: 'printer0', label: 'Printer0', type: 'printer', x: 180, y: 380 },

  // Lado Direito
  { id: 'switch2', label: 'Switch 1', sublabel: '2950-24', type: 'switch', x: 520, y: 270 },
  { id: 'pc4', label: 'PC4', type: 'pc', x: 440, y: 160 },
  { id: 'pc5', label: 'PC5', type: 'pc', x: 440, y: 340 },
  { id: 'pc6', label: 'PC6', type: 'pc', x: 620, y: 210 },
  { id: 'pc7', label: 'PC7', type: 'pc', x: 620, y: 340 },
  { id: 'printer1', label: 'Printer1', type: 'printer', x: 520, y: 380 },
];

const CONNECTIONS: NetworkConnection[] = [
  { from: 'cloud', to: 'firewall' },
  { from: 'firewall', to: 'router1' },
  { from: 'router1', to: 'switch1' },
  { from: 'router1', to: 'switch2' },
  
  { from: 'switch1', to: 'pc0' },
  { from: 'switch1', to: 'pc1' },
  { from: 'switch1', to: 'pc2' },
  { from: 'switch1', to: 'pc3' },
  { from: 'switch1', to: 'printer0' },

  { from: 'switch2', to: 'pc4' },
  { from: 'switch2', to: 'pc5' },
  { from: 'switch2', to: 'pc6' },
  { from: 'switch2', to: 'pc7' },
  { from: 'switch2', to: 'printer1' },
];

export const Rede: React.FC = () => {
  const [abaAtiva, setAbaAtiva] = useState<'topologia' | '5w1h' | 'softwares' | 'seguranca' | 'contingencia'>('topologia');

  // Estados do vídeo
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausadoPeloUsuario = useRef(false);

  // Estados para simulação interativa de arrasto (Drag & Drop)
  const [nodes, setNodes] = useState<NetworkNode[]>(INITIAL_NODES);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Reproduz o vídeo somente quando ele está visível na viewport (economiza banda e CPU)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!pausadoPeloUsuario.current) {
            video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          }
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      pausadoPeloUsuario.current = true;
      video.pause();
      setIsPlaying(false);
    } else {
      pausadoPeloUsuario.current = false;
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const handleMouseDown = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const node = nodes.find(n => n.id === id);
    if (!node || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    setDraggingId(id);
    setDragOffset({
      x: e.clientX - rect.left - node.x,
      y: e.clientY - rect.top - node.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingId || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    const newX = Math.max(20, Math.min(rect.width - 60, e.clientX - rect.left - dragOffset.x));
    const newY = Math.max(20, Math.min(rect.height - 60, e.clientY - rect.top - dragOffset.y));

    setNodes(prev => prev.map(node => node.id === draggingId ? { ...node, x: newX, y: newY } : node));
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  const resetTopology = () => {
    setNodes(INITIAL_NODES);
  };

  const softwareList = [
    { name: 'SAP ERP', desc: 'Gestão corporativa', img: '/software/sap.webp' },
    { name: 'Kubernetes', desc: 'Orquestração de contêineres', img: '/software/Kubernetes.webp' },
    { name: 'Grafana', desc: 'Dashboards & Métricas', img: '/software/Grafana.webp' },
    { name: 'Zabbix', desc: 'Monitoramento 24/7', img: '/software/Zabbix.webp' },
    { name: 'Trello', desc: 'Gestão de tarefas', img: '/software/Trello.webp' },
    { name: 'TOTVS / RM', desc: 'Gestão e PDV', img: '/software/TOTVS.webp' },
    { name: 'Thomson Reuters', desc: 'Sistemas jurídicos', img: '/software/LegalOne.webp' },
    { name: 'DocuSign', desc: 'Assinaturas digitais', img: '/software/DocuSign.webp' },
    { name: 'Docker', desc: 'Virtualização leve', img: '/software/docker.webp' },
    { name: 'ZeroTier', desc: 'Mitigação e segurança', img: '/software/ZeroTier.webp' },
  ];

  return (
    <div className="bg-[#030712] text-slate-100 min-h-screen font-sans selection:bg-amber-400 selection:text-slate-950 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#030712] pt-12 pb-20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div 
            className="absolute -top-10 -left-20 w-[600px] h-[500px] bg-amber-400/20"
            style={{ clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 80%)' }}
          />
          <div 
            className="absolute top-1/4 -right-10 w-[800px] h-[600px] bg-yellow-500/15"
            style={{ clipPath: 'polygon(20% 0%, 100% 20%, 80% 100%, 0% 80%)' }}
          />
          <div 
            className="absolute -bottom-20 -left-10 w-[700px] h-[400px] bg-amber-500/20"
            style={{ clipPath: 'polygon(0% 20%, 80% 0%, 100% 100%, 0% 100%)' }}
          />
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-amber-400/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-black text-amber-400 tracking-widest uppercase">
                INFRAESTRUTURA E CONECTIVIDADE
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Projeto de Rede & <br />
              <span className="text-amber-400 font-serif italic text-5xl sm:text-7xl font-normal tracking-wide">Segurança</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Soluções de conectividade, alta disponibilidade e segurança para manter todas as unidades FastBuy sempre online, com performance e escalabilidade.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#arquitetura"
                className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-7 py-3.5 rounded-xl text-xs tracking-wider uppercase transition shadow-lg shadow-amber-400/20 cursor-pointer"
              >
                <span>Conheça o Projeto</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#desafio"
                className="inline-flex items-center gap-3 bg-[#0a1120]/80 backdrop-blur-md hover:bg-slate-800 text-slate-200 font-bold px-7 py-3.5 rounded-xl text-xs tracking-wider border border-slate-700/80 transition cursor-pointer"
              >
                <span>Fale com nossos especialistas</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 border border-amber-400/20 backdrop-blur-md">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-white block">Mais</span>
                  <span className="text-[11px] text-slate-400 block">Segurança</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 border border-amber-400/20 backdrop-blur-md">
                  <Activity className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-white block">Alta</span>
                  <span className="text-[11px] text-slate-400 block">Disponibilidade</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 border border-amber-400/20 backdrop-blur-md">
                  <Network className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-white block">Conectividade</span>
                  <span className="text-[11px] text-slate-400 block">Inteligente</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 border border-amber-400/20 backdrop-blur-md">
                  <Settings className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-white block">Suporte</span>
                  <span className="text-[11px] text-slate-400 block">Especializado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[26px] p-1.5 bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 shadow-2xl shadow-amber-500/20">
              <div className="relative rounded-[20px] overflow-hidden bg-slate-950 aspect-video group border border-amber-400/40">
                
                {/* VÍDEO PRINCIPAL DA FASTBUY */}
                <video
                  ref={videoRef}
                  poster="/Fastbuys-poster.webp"
                  preload="metadata"
                  loop
                  muted
                  playsInline
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover"
                >
                  <source src="/Fastbuys.webm" type="video/webm" />
                  <source src="/Fastbuys.mp4" type="video/mp4" />
                </video>
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                
                {/* Badge no Topo */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="text-[10px] font-bold text-amber-400 bg-slate-950/90 px-3 py-1 rounded-full border border-amber-400/40 backdrop-blur-md shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    Apresentação FastBuy
                  </span>
                </div>

                {/* Controles do Vídeo Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 z-10 pointer-events-none">
                  <div />
                  
                  <div className="flex items-center justify-between pointer-events-auto">
                    <span className="text-xs font-bold text-white tracking-widest uppercase bg-slate-950/80 px-4 py-1.5 rounded-full border border-slate-700/60 backdrop-blur-md hidden sm:inline-block">
                      Infraestrutura que conecta o seu negócio
                    </span>

                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        onClick={togglePlay}
                        className="p-3 rounded-full bg-amber-400 text-slate-950 hover:bg-amber-300 transition shadow-lg shadow-amber-400/30"
                        title={isPlaying ? "Pausar" : "Reproduzir"}
                      >
                        {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                      </button>

                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="hidden sm:block absolute -bottom-6 -right-4 text-right transform rotate-[-3deg]">
              <span className="text-amber-400 font-serif italic text-lg tracking-wide block">
                Conexões que impulsionam o amanhã
              </span>
            </div>
          </div>

        </div>

        {/* MÉTRICAS PRINCIPAIS */}
        <div className="max-w-[1440px] mx-auto px-6 mt-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-[#09111e]/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white block leading-none">32+</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Unidades Conectadas<br />
                  <span className="text-slate-500">Lojas, Matriz e CD</span>
                </span>
              </div>
            </div>

            <div className="bg-[#09111e]/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white block leading-none">99,9%</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Disponibilidade<br />
                  <span className="text-slate-500">Operação contínua</span>
                </span>
              </div>
            </div>

            <div className="bg-[#09111e]/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white block leading-none">SD-WAN</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Roteamento inteligente<br />
                  <span className="text-slate-500">Entre múltiplos links</span>
                </span>
              </div>
            </div>

            <div className="bg-[#09111e]/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white block leading-none">HSRP</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Alta disponibilidade<br />
                  <span className="text-slate-500">Gateways redundantes</span>
                </span>
              </div>
            </div>

            <div className="bg-[#09111e]/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <CloudLightning className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white block leading-none">DDoS</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Proteção avançada<br />
                  <span className="text-slate-500">Mitigação de ataques</span>
                </span>
              </div>
            </div>

            <div className="bg-[#09111e]/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white block leading-none">24/7</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Monitoramento<br />
                  <span className="text-slate-500">Equipe especializada</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. O DESAFIO & ARQUITETURA */}
      <section id="arquitetura" className="max-w-[1440px] mx-auto px-6 py-16 scroll-mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 space-y-6" id="desafio">
            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
                O DESAFIO
              </span>
              <h2 className="text-3xl font-black text-white leading-tight">
                Superar os desafios de conectividade no varejo
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Garantir que todas as unidades estejam sempre conectadas, com segurança, desempenho e escalabilidade, mesmo diante de falhas, ataques e crescimento acelerado.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#09111e] border border-slate-800 p-5 rounded-2xl space-y-2">
                <div className="p-2.5 w-fit rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Indisponibilidade</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Redução de impactos causados por falhas de links e equipamentos.
                </p>
              </div>

              <div className="bg-[#09111e] border border-slate-800 p-5 rounded-2xl space-y-2">
                <div className="p-2.5 w-fit rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Segurança</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Proteção contra ataques DDoS e tráfego malicioso.
                </p>
              </div>

              <div className="bg-[#09111e] border border-slate-800 p-5 rounded-2xl space-y-2">
                <div className="p-2.5 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Escalabilidade</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Infraestrutura preparada para novas lojas e expansão regional.
                </p>
              </div>

              <div className="bg-[#09111e] border border-slate-800 p-5 rounded-2xl space-y-2">
                <div className="p-2.5 w-fit rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Sliders className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Gestão</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Maior visibilidade e controle de toda a rede.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-[#09111e] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
                ARQUITETURA DA REDE & PLANEJAMENTO
              </span>
              <h3 className="text-xl font-black text-white">Infraestrutura moderna e detalhamento do projeto</h3>
            </div>

            {/* Abas */}
            <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
              <button
                onClick={() => setAbaAtiva('topologia')}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition ${
                  abaAtiva === 'topologia'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Topologia de Rede Atualizada
              </button>
              <button
                onClick={() => setAbaAtiva('5w1h')}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition ${
                  abaAtiva === '5w1h'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Técnica 5W1H
              </button>
              <button
                onClick={() => setAbaAtiva('softwares')}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition ${
                  abaAtiva === 'softwares'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Softwares Integrados
              </button>
              <button
                onClick={() => setAbaAtiva('seguranca')}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition ${
                  abaAtiva === 'seguranca'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Segurança
              </button>
              <button
                onClick={() => setAbaAtiva('contingencia')}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition ${
                  abaAtiva === 'contingencia'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Contingência
              </button>
            </div>

            {/* Conteúdo Dinâmico */}
            <div className="bg-[#030712] border border-slate-800 rounded-2xl p-4 sm:p-6 min-h-[460px] flex flex-col justify-center">
              
              {/* ABA 1: TOPOLOGIA INTERATIVA COM DRAG & DROP */}
              {abaAtiva === 'topologia' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-2 text-xs text-amber-400 font-bold">
                      <Move className="w-4 h-4 animate-bounce" />
                      <span>Simulação Interativa: Arraste os dispositivos da rede livremente</span>
                    </div>
                    <button 
                      onClick={resetTopology} 
                      className="flex items-center gap-1.5 text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Resetar Posições</span>
                    </button>
                  </div>

                  {/* Canvas de Arraste Interativo */}
                  <div 
                    ref={containerRef}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    className="relative w-full h-[450px] bg-slate-950/90 rounded-xl border border-slate-800 overflow-hidden select-none cursor-crosshair bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]"
                  >
                    {/* Linhas de Conexão SVG */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      {CONNECTIONS.map((conn, idx) => {
                        const fromNode = nodes.find(n => n.id === conn.from);
                        const toNode = nodes.find(n => n.id === conn.to);
                        if (!fromNode || !toNode) return null;

                        return (
                          <line
                            key={idx}
                            x1={fromNode.x + 24}
                            y1={fromNode.y + 24}
                            x2={toNode.x + 24}
                            y2={toNode.y + 24}
                            stroke="#38bdf8"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                            className="opacity-70"
                          />
                        );
                      })}
                    </svg>

                    {/* Nó de Dispositivo da Rede */}
                    {nodes.map(node => (
                      <div
                        key={node.id}
                        onMouseDown={(e) => handleMouseDown(node.id, e)}
                        style={{ left: `${node.x}px`, top: `${node.y}px` }}
                        className={`absolute flex flex-col items-center justify-center p-2 rounded-xl cursor-grab active:cursor-grabbing transition-shadow duration-150 ${
                          draggingId === node.id ? 'z-50 scale-110 shadow-2xl shadow-amber-400/50' : 'z-10'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-lg ${
                          node.type === 'router' ? 'bg-sky-500/20 border-sky-400 text-sky-400' :
                          node.type === 'switch' ? 'bg-amber-400/20 border-amber-400 text-amber-400' :
                          node.type === 'firewall' ? 'bg-rose-500/20 border-rose-400 text-rose-400' :
                          node.type === 'cloud' ? 'bg-indigo-500/20 border-indigo-400 text-indigo-400' :
                          'bg-slate-800 border-slate-700 text-slate-200'
                        }`}>
                          {node.type === 'router' && <Network className="w-6 h-6" />}
                          {node.type === 'switch' && <Server className="w-6 h-6" />}
                          {node.type === 'firewall' && <ShieldCheck className="w-6 h-6" />}
                          {node.type === 'cloud' && <CloudLightning className="w-6 h-6" />}
                          {node.type === 'pc' && <span className="text-xs font-bold">PC</span>}
                          {node.type === 'printer' && <span className="text-xs font-bold">PRN</span>}
                        </div>
                        <span className="text-[10px] font-bold text-white mt-1 whitespace-nowrap bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                          {node.label}
                        </span>
                        {node.sublabel && (
                          <span className="text-[8px] text-amber-400 font-mono">{node.sublabel}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">Perímetro e Nuvem</span>
                      <p className="text-slate-300">Conexão redundante à Internet via Firewall e instâncias AWS/Cloud.</p>
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">Camada Core (HSRP)</span>
                      <p className="text-slate-300">Roteamento de alta disponibilidade interligando a camada de distribuição.</p>
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">Acesso e Dispositivos</span>
                      <p className="text-slate-300">Switches de acesso conectados aos terminais, servidores e pontos de venda.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA 2: TÉCNICA 5W1H */}
              {abaAtiva === '5w1h' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[11px] sm:text-xs">
                    <thead>
                      <tr className="border-b border-amber-400/30 text-amber-400 font-black uppercase tracking-wider bg-amber-400/5">
                        <th className="p-2.5 w-1/6">What</th>
                        <th className="p-2.5 w-1/6">Who</th>
                        <th className="p-2.5 w-1/6">Where</th>
                        <th className="p-2.5 w-1/6">When</th>
                        <th className="p-2.5 w-1/6">Why</th>
                        <th className="p-2.5 w-1/6">How</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      <tr>
                        <td className="p-2.5 align-top">
                          <strong>Implantação de uma solução integrada composta por:</strong>
                          <ol className="list-decimal list-inside mt-1 space-y-1 text-slate-400">
                            <li>Migração da topologia tradicional para SD-WAN</li>
                            <li>Configuração de alta disponibilidade na borda utilizando o protocolo HSRP</li>
                            <li>Ativação de uma Caixa de Mitigação dedicada contra ataques volumétricos (DDoS)</li>
                          </ol>
                        </td>
                        <td className="p-2.5 align-top">
                          <p><strong>Aprovação e Coordenação:</strong> Gestão de TI / Analista de Infraestrutura.</p>
                          <p className="mt-1"><strong>Execução Técnica:</strong> Engenharia de Redes e Equipe de Segurança da Informação (Cybersecurity).</p>
                          <p className="mt-1"><strong>Apoio Externo:</strong> Operadoras de telecomunicação (fornecimento de links) e parceiros de licenciamento do SD-WAN/Firewall.</p>
                        </td>
                        <td className="p-2.5 align-top space-y-1.5">
                          <p><strong>SD-WAN:</strong> Appliances físicos instalados na Sede/Filiais e Appliance Virtual (vEdge) implementado na nuvem (AWS).</p>
                          <p><strong>HSRP:</strong> Configurado diretamente nos roteadores de borda interligados à WAN.</p>
                          <p><strong>Caixa de Mitigação:</strong> Posicionada na camada de Core/Borda, logo abaixo dos roteadores e antes do Firewall, inspecionando todo o tráfego Norte-Sul.</p>
                        </td>
                        <td className="p-2.5 align-top space-y-1 text-slate-400">
                          <p className="text-white font-bold">Cronograma estimado de 4 a 6 semanas, dividido em:</p>
                          <p><strong className="text-amber-400">Fase 1 (Semana 1):</strong> Planejamento, levantamento de requisitos e desenho lógico.</p>
                          <p><strong className="text-amber-400">Fase 2 (Semana 2-3):</strong> Configuração em ambiente de homologação (Lab/Packet Tracer) e testes de failover HSRP.</p>
                          <p><strong className="text-amber-400">Fase 3 (Semana 4-5):</strong> Janela de manutenção programada (Go-Live) para instalação física e ativação do SD-WAN.</p>
                          <p><strong className="text-amber-400">Fase 4 (Semana 6):</strong> Ajustes de QoS, regras da caixa de mitigação e monitoramento contínuo.</p>
                        </td>
                        <td className="p-2.5 align-top space-y-1.5">
                          <p><strong>SD-WAN:</strong> Para garantir roteamento inteligente baseado em aplicações (como SAP e nuvem), otimizar o uso de múltiplos links e centralizar a gerência.</p>
                          <p><strong>HSRP:</strong> Para eliminar pontos únicos de falha físicos na saída da internet, garantindo failover automático em milissegundos.</p>
                          <p><strong>Mitigação:</strong> Para proteger o perímetro de rede e os serviços internos/externos contra indisponividades causadas por ataques DDoS.</p>
                        </td>
                        <td className="p-2.5 align-top space-y-2">
                          <div className="bg-slate-900 p-1.5 rounded border border-slate-800">
                            <span className="text-amber-400 font-bold block">Fase 1</span> Redundância (HSRP)
                          </div>
                          <div className="bg-slate-900 p-1.5 rounded border border-slate-800">
                            <span className="text-amber-400 font-bold block">Fase 2</span> Proteção (Caixa de mitigação)
                          </div>
                          <div className="bg-slate-900 p-1.5 rounded border border-slate-800">
                            <span className="text-amber-400 font-bold block">Fase 3</span> Inteligência de Rede (SD-WAN)
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* ABA 3: SOFTWARES */}
              {abaAtiva === 'softwares' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <Boxes className="w-5 h-5 text-amber-400" /> Softwares Integrados à Infraestrutura
                    </h4>
                    <span className="text-xs text-slate-400">Sistemas corporativos e de gestão operacionais</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {softwareList.map((item, idx) => (
                      <div 
                        key={idx} 
                        className="bg-slate-900/90 border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-center text-center transition group shadow-lg"
                      >
                        <div className="w-20 h-20 mb-3 flex items-center justify-center p-2 bg-slate-950/70 rounded-2xl border border-slate-800/80 group-hover:scale-110 transition duration-300">
                          <img loading="lazy" decoding="async" width={240} height={240} 
                            src={item.img} 
                            alt={item.name} 
                            className="max-h-full max-w-full object-contain" 
                          />
                        </div>
                        <span className="text-xs font-bold text-white group-hover:text-amber-400 transition">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-slate-400 mt-1">
                          {item.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ABA 4: SEGURANÇA */}
              {abaAtiva === 'seguranca' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-4 gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-amber-400" /> Camada de Proteção Cibernética
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Inspeção contínua e mitigação de tráfego malicioso em tempo real.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Proteção Ativa
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Card Capacidade */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#0a1324] to-[#050b14] border border-slate-800 hover:border-amber-400/40 p-5 rounded-2xl transition group shadow-xl">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl group-hover:bg-amber-400/10 transition" />
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Capacidade</span>
                        <div className="p-2 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20">
                          <Zap className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-3xl font-black text-white tracking-tight mb-1">Multi-Tbps</div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Estrutura preparada para absorver volumosos ataques DDoS sem degradar a largura de banda corporativa.
                      </p>
                    </div>

                    {/* Card Tempo de Resposta */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#0a1324] to-[#050b14] border border-slate-800 hover:border-amber-400/40 p-5 rounded-2xl transition group shadow-xl">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-400/5 rounded-full blur-2xl group-hover:bg-sky-400/10 transition" />
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">Tempo de Resposta</span>
                        <div className="p-2 rounded-xl bg-sky-400/10 text-sky-400 border border-sky-400/20">
                          <Clock className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-3xl font-black text-white tracking-tight mb-1">&lt; 1 Segundo</div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Desvio instantâneo via BGP Flowspec para o Scrubbing Center assim que uma anomalia é identificada.
                      </p>
                    </div>
                  </div>

                  {/* Detalhamento Técnico da Solução */}
                  <div className="bg-[#09111e]/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-xl">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Mecanismo de Defesa</span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Inspeção de tráfego com caixas Nomodo na borda da rede. Tráfego anômalo é desviado para limpeza na infraestrutura <strong className="text-white">Sage Networks</strong> via <strong className="text-amber-400">BGP Flowspec</strong>.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                        Nomodo Edge
                      </span>
                      <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                        Sage Scrubbing
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA 5: CONTINGÊNCIA */}
              {abaAtiva === 'contingencia' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-4 gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-2">
                        <Layers className="w-5 h-5 text-amber-400" /> Plano de Failover e Redundância
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Mecanismos automatizados de resiliência sem intervenção manual.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400/10 text-amber-400 border border-amber-400/20">
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        Failover Automático
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {/* Linha 1 - Link */}
                    <div className="bg-[#09111e]/90 border border-slate-800 hover:border-amber-400/40 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition group">
                      <div className="flex items-center gap-3.5">
                        <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                          <Network className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className="text-xs font-bold text-white">Falha de Link Principal</h5>
                            <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-slate-800 text-slate-400 border border-slate-700">WAN</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Queda ou degradação na conexão física da operadora primária.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 bg-[#030712] px-4 py-2 rounded-xl border border-slate-800/80 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold text-amber-400">Comutação SD-WAN imediata</span>
                      </div>
                    </div>

                    {/* Linha 2 - Roteador */}
                    <div className="bg-[#09111e]/90 border border-slate-800 hover:border-amber-400/40 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition group">
                      <div className="flex items-center gap-3.5">
                        <div className="p-3 rounded-xl bg-sky-400/10 text-sky-400 border border-sky-400/20 shrink-0">
                          <Cpu className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className="text-xs font-bold text-white">Falha de Roteador Core</h5>
                            <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-slate-800 text-slate-400 border border-slate-700">Hardware</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Interrupção física ou desligamento do equipamento primário de borda.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 bg-[#030712] px-4 py-2 rounded-xl border border-slate-800/80 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold text-sky-400">Failover HSRP Ativo/Passivo</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0a1120] border border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="text-amber-400 font-bold">Resiliência Operacional:</span>
                      Tolerância contínua a falhas de hardware e links sem perda de sessão nos PDVs.
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">MTTR &lt; 50ms</span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* 3. TECNOLOGIAS UTILIZADAS (REFORMULADO) */}
      <section className="max-w-[1440px] mx-auto px-6 py-12 border-t border-slate-800/80">
        <div className="mb-8">
          <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
            TECNOLOGIAS UTILIZADAS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Soluções líderes de mercado para um ambiente mais seguro e eficiente
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-amber-400 transition">
              <Terminal className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-black text-white block group-hover:text-amber-400 transition">cisco</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Equipamentos de rede e segurança</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-amber-400 transition">
              <Shield className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-black text-amber-400 block">SAGE</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Scrubbing Center e mitigação DDoS</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-amber-400 transition">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-black text-amber-400 block">NOMODO</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Proteção contra ameaças avançadas</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-amber-400 transition">
              <Cloud className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-black text-white block uppercase group-hover:text-amber-400 transition">AWS</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Nuvem e conectividade</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-amber-400 transition">
              <Network className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-bold text-white block group-hover:text-amber-400 transition">SD-WAN</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Roteamento inteligente entre links</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-amber-400 transition">
              <Server className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-bold text-white block group-hover:text-amber-400 transition">HSRP</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Alta disponibilidade de gateways</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-rose-500/30 text-rose-500 transition">
              <Activity className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-black text-rose-500 block uppercase">ZABBIX</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Monitoramento proativo 24/7</span>
            </div>
          </div>

          <div className="bg-[#09111e] border border-slate-800 hover:border-amber-400/50 p-5 rounded-2xl flex flex-col items-center justify-between transition group shadow-lg">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-amber-400/30 text-slate-400 transition">
              <Sliders className="w-6 h-6" />
            </div>
            <div className="text-center mt-3">
              <span className="text-sm font-bold text-white block group-hover:text-amber-400 transition">Outros</span>
              <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Ferramentas e softwares corporativos</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PLANO DE CONTINGÊNCIA & CRONOGRAMA (REFORMULADO) */}
      <section className="max-w-[1440px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card Esquerdo - Plano de Contingência */}
          <div className="lg:col-span-6 bg-[#09111e] border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
                PLANO DE CONTINGÊNCIA
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                Procedimentos para manter a operação em qualquer cenário
              </h3>
            </div>

            {/* Steps do Fluxo */}
            <div className="grid grid-cols-5 gap-2 my-8 text-center relative">
              <div className="space-y-3 relative z-10">
                <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center mx-auto text-xs shadow-lg shadow-amber-400/20">
                  01
                </div>
                <div>
                  <span className="text-xs font-bold text-white block leading-tight">Falha no Link</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Detecção automática da indisponibilidade.</span>
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center mx-auto text-xs shadow-lg shadow-amber-400/20">
                  02
                </div>
                <div>
                  <span className="text-xs font-bold text-white block leading-tight">SD-WAN</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Redirecionamento do tráfego.</span>
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center mx-auto text-xs shadow-lg shadow-amber-400/20">
                  03
                </div>
                <div>
                  <span className="text-xs font-bold text-white block leading-tight">HSRP</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Gateway continua disponível.</span>
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center mx-auto text-xs shadow-lg shadow-amber-400/20">
                  04
                </div>
                <div>
                  <span className="text-xs font-bold text-white block leading-tight">Mitigação DDoS</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Proteção ativa contra ataques.</span>
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center mx-auto text-xs shadow-lg shadow-amber-400/20">
                  05
                </div>
                <div>
                  <span className="text-xs font-bold text-white block leading-tight">Operação Contínua</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Lojas e sistemas sempre online.</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#030712] border border-slate-800 text-xs text-slate-400 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-400/10 text-amber-400 shrink-0 border border-amber-400/20">
                <Zap className="w-4 h-4" />
              </div>
              <p>
                <strong className="text-white">Garantia de Uptime:</strong> O acionamento dos mecanismos de segurança ocorre sem a necessidade de intervenção humana manual.
              </p>
            </div>
          </div>

          {/* Card Direito - Cronograma 5W1H */}
          <div className="lg:col-span-6 bg-[#09111e] border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
                CRONOGRAMA DO PROJETO (5W1H)
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-6">
                Implantação em fases contínuas de 4 a 6 semanas
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#030712] border border-slate-800/80 hover:border-amber-400/30 transition">
                  <span className="font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg border border-amber-400/20 shrink-0">
                    Fase 1 (Semana 1)
                  </span>
                  <span className="text-slate-300 font-medium text-right ml-4">
                    Planejamento, levantamento de requisitos e desenho lógico
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#030712] border border-slate-800/80 hover:border-amber-400/30 transition">
                  <span className="font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg border border-amber-400/20 shrink-0">
                    Fase 2 (Semana 2-3)
                  </span>
                  <span className="text-slate-300 font-medium text-right ml-4">
                    Configuração em homologação (Lab/Packet Tracer) e testes HSRP
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#030712] border border-slate-800/80 hover:border-amber-400/30 transition">
                  <span className="font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg border border-amber-400/20 shrink-0">
                    Fase 3 (Semana 4-5)
                  </span>
                  <span className="text-slate-300 font-medium text-right ml-4">
                    Janela de manutenção (Go-Live) para instalação e ativação SD-WAN
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#030712] border border-slate-800/80 hover:border-amber-400/30 transition">
                  <span className="font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg border border-amber-400/20 shrink-0">
                    Fase 4 (Semana 6)
                  </span>
                  <span className="text-slate-300 font-medium text-right ml-4">
                    Ajustes de QoS, regras de mitigação e monitoramento contínuo
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Prazo Total: 6 Semanas</span>
              </div>
              <span className="text-amber-400 font-black tracking-widest text-xs uppercase block">
                DISCIPLINA | PLANEJAMENTO | RESULTADOS
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Rede;