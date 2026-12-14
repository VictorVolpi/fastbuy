import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Network, 
  Cpu, 
  ArrowRight, 
  Activity, 
  Building2, 
  CheckCircle2, 
  Layers,
  Radio,
  Server,
  Globe2,
  Lock,
  Zap,
  Check
} from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="bg-[#0b0f19] text-slate-100 min-h-screen font-sans selection:bg-sky-500/30 selection:text-sky-200 relative overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 border-b border-slate-800/80 overflow-hidden min-h-[720px] flex items-center">
        
        {/* Vetores / Feixes Geométricos em Azul Claro ao Fundo */}
        <div className="absolute top-0 right-0 w-full lg:w-2/3 h-full pointer-events-none z-0">
          <div 
            className="absolute -top-10 right-[-5%] w-[80%] h-[340px] bg-sky-400/90 opacity-80 backdrop-blur-sm"
            style={{ clipPath: 'polygon(20% 0%, 100% 0%, 100% 65%, 0% 100%)' }}
          />
          <div 
            className="absolute top-[38%] right-0 w-[60%] h-[18px] bg-cyan-300 opacity-85"
            style={{ clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
          />
          <div 
            className="absolute -bottom-12 right-[-5%] w-[75%] h-[300px] bg-sky-400/90 opacity-80 backdrop-blur-sm"
            style={{ clipPath: 'polygon(35% 0%, 100% 40%, 100% 100%, 0% 100%)' }}
          />
          <div 
            className="absolute bottom-2 right-[10%] w-[50%] h-[20px] bg-cyan-400 opacity-90"
            style={{ clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Lado Esquerdo: Textos e CTA */}
            <div className="lg:col-span-7 space-y-8 text-left">
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-sky-400/10 text-sky-400 border border-sky-400/30 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
                </span>
                Infraestrutura E-Commerce de Alta Performance
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] font-sans">
                Conectividade Ultra Rápida & <br />
                <span className="text-sky-400 font-serif">Segurança Inabalável</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
                Conectamos as operações da <strong className="text-sky-400 font-semibold">FastBuy</strong> via SD-WAN redundante, com failover de milissegundos via HSRP e proteção cibernética de borda contra ataques volumétricos DDoS.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/rede"
                  className="px-8 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-sky-400 hover:bg-sky-300 transition-all shadow-lg shadow-sky-400/25 flex items-center gap-2"
                >
                  Explorar Projeto de Rede
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sobre"
                  className="px-8 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-200 bg-slate-900/80 border border-slate-800 hover:bg-slate-800 hover:border-sky-400/30 transition-all"
                >
                  Conhecer a FastBuy
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap gap-3 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                  <span>Mitigação Scrubbing Center</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                  <span>Criptografia IPsec</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                  <span>Failover Automático</span>
                </div>
              </div>

            </div>

            {/* Lado Direito: Dashboard Operacional Interativo (Substituindo o vídeo) */}
            <div className="lg:col-span-5 relative flex justify-center items-center [perspective:1000px]">
              
              {/* Glow de Fundo */}
              <div className="absolute w-[120%] h-[120%] bg-gradient-to-tr from-sky-500/20 via-cyan-400/15 to-emerald-500/10 blur-3xl rounded-full -z-10 animate-pulse pointer-events-none" />

              {/* Contêiner de Borda com Brilho Neon */}
              <div className="relative w-full max-w-[540px] p-[2px] rounded-2xl bg-gradient-to-br from-sky-400/70 via-cyan-500/30 to-emerald-400/60 shadow-[0_0_50px_rgba(56,189,248,0.2)] transition-all duration-500 hover:scale-[1.02] group">
                
                {/* Janela estilo macOS */}
                <div className="w-full bg-[#0d1322]/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl relative overflow-hidden border border-slate-800/60">
                  
                  {/* Lines Shimmer Effect */}
                  <div className="absolute -inset-full top-0 block w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none z-20" />

                  {/* Header da Janela */}
                  <div className="flex items-center justify-between px-2 py-1.5 border-b border-slate-800/80 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-sm shadow-rose-500/50" />
                      <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-sm shadow-amber-500/50" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-sm shadow-emerald-500/50" />
                    </div>
                    
                    <div className="flex items-center gap-2 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[11px] font-semibold">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      SD-WAN Active Status
                    </div>
                  </div>

                  {/* Conteúdo do Dashboard de Rede */}
                  <div className="space-y-4 font-mono text-xs">
                    
                    {/* Top Stats Cards */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
                        <span className="text-[10px] text-slate-400 block uppercase">Latência SP/RJ</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          <span className="text-sm font-bold text-white">4.2 ms</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
                        <span className="text-[10px] text-slate-400 block uppercase">Proteção DDoS</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Lock className="w-3.5 h-3.5 text-sky-400" />
                          <span className="text-sm font-bold text-emerald-400">Ativa</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
                        <span className="text-[10px] text-slate-400 block uppercase">Thruput SD-WAN</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
                          <span className="text-sm font-bold text-white">9.8 Gbps</span>
                        </div>
                      </div>
                    </div>

                    {/* Lista de Unidades e Links */}
                    <div className="bg-slate-950/80 rounded-xl border border-slate-800/80 p-3 space-y-2.5">
                      <div className="flex justify-between items-center text-[11px] text-slate-400 pb-2 border-b border-slate-800/60 font-semibold uppercase tracking-wider">
                        <span>Unidade / Nó</span>
                        <span>Link Principal</span>
                        <span>Status Link</span>
                      </div>

                      <div className="flex justify-between items-center text-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-sky-400" />
                          <span className="font-sans font-bold text-white">Matriz São Paulo (SP)</span>
                        </div>
                        <span className="text-slate-400 text-[11px]">Fibra 10 Gbps</span>
                        <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                          <Check className="w-3 h-3" /> HSRP Primary
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-sky-400" />
                          <span className="font-sans font-bold text-white">Filial Minas Gerais (MG)</span>
                        </div>
                        <span className="text-slate-400 text-[11px]">IPsec SD-WAN</span>
                        <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                          <Check className="w-3 h-3" /> Online
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-sky-400" />
                          <span className="font-sans font-bold text-white">Filial Paraná (PR)</span>
                        </div>
                        <span className="text-slate-400 text-[11px]">IPsec SD-WAN</span>
                        <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                          <Check className="w-3 h-3" /> Online
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-sky-400" />
                          <span className="font-sans font-bold text-white">Filial Rio de Janeiro (RJ)</span>
                        </div>
                        <span className="text-slate-400 text-[11px]">IPsec SD-WAN</span>
                        <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                          <Check className="w-3 h-3" /> Online
                        </span>
                      </div>
                    </div>

                    {/* Barra de Status e Scrubbing */}
                    <div className="p-3 bg-sky-950/30 border border-sky-500/20 rounded-xl flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2 text-sky-300">
                        <ShieldCheck className="w-4 h-4 text-sky-400" />
                        <span>Sage Networks Scrubbing Center: <strong>0 Ameaças Detectadas</strong></span>
                      </div>
                      <span className="text-sky-400 font-bold">100% Clean Data</span>
                    </div>

                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PAINEL DE MÉTRICAS */}
      <section className="bg-slate-900/90 border-b border-slate-800 py-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest bg-sky-400/10 px-3 py-1.5 rounded-md border border-sky-400/20 inline-block">
                Confiabilidade & Performance
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Operação Sincronizada Sem Interrupções
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Nossa infraestrutura foi projetada para conectar a Matriz em SP às filiais de MG, PR e RJ em tempo real, garantindo resiliência operacional contínua durante grandes picos de acesso.
              </p>
              <div className="pt-2">
                <Link
                  to="/inventario"
                  className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-bold text-xs uppercase tracking-wider group"
                >
                  <Cpu className="w-4 h-4 text-sky-400" />
                  Consultar Inventário de Hardware 
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Cards de Métricas */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div className="bg-slate-950/90 border border-sky-400/20 hover:border-sky-400/50 p-6 rounded-2xl shadow-lg transition-all hover:-translate-y-1">
                <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/30 flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5 text-sky-400" />
                </div>
                <span className="text-3xl sm:text-4xl font-black text-white block tracking-tight">310</span>
                <span className="text-xs font-semibold text-sky-400/90 uppercase tracking-wider mt-1 block">Estações Ativas</span>
              </div>

              <div className="bg-slate-950/90 border border-sky-400/20 hover:border-sky-400/50 p-6 rounded-2xl shadow-lg transition-all hover:-translate-y-1">
                <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/30 flex items-center justify-center mb-4">
                  <Network className="w-5 h-5 text-sky-400" />
                </div>
                <span className="text-3xl sm:text-4xl font-black text-white block tracking-tight">4</span>
                <span className="text-xs font-semibold text-sky-400/90 uppercase tracking-wider mt-1 block">Unidades Conectadas</span>
              </div>

              <div className="bg-slate-950/90 border border-sky-400/20 hover:border-sky-400/50 p-6 rounded-2xl shadow-lg transition-all hover:-translate-y-1">
                <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/30 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5 text-sky-400" />
                </div>
                <span className="text-3xl sm:text-4xl font-black text-white block tracking-tight">100%</span>
                <span className="text-xs font-semibold text-sky-400/90 uppercase tracking-wider mt-1 block">Proteção Anti-DDoS</span>
              </div>

              <div className="bg-slate-950/90 border border-sky-400/20 hover:border-sky-400/50 p-6 rounded-2xl shadow-lg transition-all hover:-translate-y-1">
                <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/30 flex items-center justify-center mb-4">
                  <Activity className="w-5 h-5 text-sky-400" />
                </div>
                <span className="text-3xl sm:text-4xl font-black text-white block tracking-tight">99.9%</span>
                <span className="text-xs font-semibold text-sky-400/90 uppercase tracking-wider mt-1 block">SLA Uptime HSRP</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ARQUITETURA DE REDE */}
      <section className="py-20 px-6 max-w-7xl mx-auto relative z-10">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Arquitetura de Rede & Segurança
          </h2>
          <p className="text-slate-300 text-sm mt-1">
            Detalhamento técnico das tecnologias aplicadas em nossa infraestrutura.
          </p>
        </div>

        <div className="space-y-4">
          
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-400/40 transition-all grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-lg">
            <div className="md:col-span-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-400/10 text-sky-400 flex items-center justify-center border border-sky-400/30 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Mitigação DDoS Volumétrico</h3>
                <span className="text-xs text-sky-400 font-mono font-medium">Segurança de Borda</span>
              </div>
            </div>
            <div className="md:col-span-6 text-sm text-slate-200 leading-relaxed">
              Inspeção local profunda via <strong className="text-sky-400">Caixa Nomodo</strong> em conjunto com Scrubbing Center da <strong className="text-sky-400">Sage Networks</strong> para desvio limpo via BGP Flowspec.
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <Link to="/rede" className="text-xs font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 group bg-sky-400/10 px-3 py-2 rounded-lg border border-sky-400/20">
                Detalhes <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-400/40 transition-all grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-lg">
            <div className="md:col-span-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-400/10 text-sky-400 flex items-center justify-center border border-sky-400/30 shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">SD-WAN & Failover HSRP</h3>
                <span className="text-xs text-sky-400 font-mono font-medium">Alta Disponibilidade</span>
              </div>
            </div>
            <div className="md:col-span-6 text-sm text-slate-200 leading-relaxed">
              Interconexão segura entre Matriz e Filiais com gateways redundantes, garantindo que falhas de link não interrompam os fluxos de vendas.
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <Link to="/rede" className="text-xs font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 group bg-sky-400/10 px-3 py-2 rounded-lg border border-sky-400/20">
                Topologia <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-400/40 transition-all grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-lg">
            <div className="md:col-span-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-400/10 text-sky-400 flex items-center justify-center border border-sky-400/30 shrink-0">
                <Radio className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Monitoramento & IoT</h3>
                <span className="text-xs text-sky-400 font-mono font-medium">Infraestrutura Física</span>
              </div>
            </div>
            <div className="md:col-span-6 text-sm text-slate-200 leading-relaxed">
              Infraestrutura física monitorada por câmeras Intelbras IP PoE, gravadores NVR dedicados e controle de acesso biométrico corporativo.
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <Link to="/inventario" className="text-xs font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 group bg-sky-400/10 px-3 py-2 rounded-lg border border-sky-400/20">
                Equipamentos <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ATIVOS DE HARDWARE */}
      <section className="bg-slate-900/60 border-t border-slate-800 py-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Ativos de Hardware em Operação
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Componentes computacionais implantados para sustentar a demanda e-commerce.
            </p>
          </div>

          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-sky-400 font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-4 px-6">Categoria</th>
                    <th className="py-4 px-6">Modelo / Equipamento</th>
                    <th className="py-4 px-6">Aplicação Principal</th>
                    <th className="py-4 px-6 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-200">
                  <tr className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-white flex items-center gap-2.5">
                      <Server className="w-4 h-4 text-sky-400" /> Servidores
                    </td>
                    <td className="py-4 px-6 font-mono text-sky-400">Dell PowerEdge R650</td>
                    <td className="py-4 px-6 text-slate-300">Virtualização de Banco de Dados e Serviços Core</td>
                    <td className="py-4 px-6 text-right font-medium text-emerald-400 flex items-center justify-end gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Operacional
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-white flex items-center gap-2.5">
                      <Network className="w-4 h-4 text-sky-400" /> Comutação
                    </td>
                    <td className="py-4 px-6 font-mono text-sky-400">Dell N3000 Series</td>
                    <td className="py-4 px-6 text-slate-300">Switching L3 Core com failover e agregação de links</td>
                    <td className="py-4 px-6 text-right font-medium text-emerald-400 flex items-center justify-end gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Operacional
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-white flex items-center gap-2.5">
                      <Cpu className="w-4 h-4 text-sky-400" /> Estações
                    </td>
                    <td className="py-4 px-6 font-mono text-sky-400">118 Estações Corporativas</td>
                    <td className="py-4 px-6 text-slate-300">Terminais operacionais de logística e administrativo</td>
                    <td className="py-4 px-6 text-right font-medium text-emerald-400 flex items-center justify-end gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Operacional
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;