import React, { useState } from 'react';
import { 
  Server, 
  Search, 
  ArrowRight, 
  ShieldCheck, 
  Settings, 
  Cpu, 
  Laptop, 
  Printer, 
  Radio, 
  TrendingUp, 
  Users, 
  Building2, 
  Sparkles,
  Network,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

/* ============================================================================
 * COMPONENTE DE FUNDO GEOMÉTRICO
 * ============================================================================ */
const TechBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#080c14]">
      {/* Importação da fonte cursiva (Caveat) */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');`}
      </style>

      {/* 1. Forma Geométrica Superior Direita */}
      <div 
        className="absolute top-0 right-0 w-[55vw] h-[55vh] bg-[#2892cd]"
        style={{
          clipPath: 'polygon(15% 0%, 100% 0%, 100% 75%, 0% 55%)'
        }}
      />

      {/* 2. Linha/Faixa Horizontal de Acento no Centro */}
      <div 
        className="absolute top-[52vh] right-0 w-[45vw] h-[12px] bg-[#38bdf8] opacity-90"
      />

      {/* 3. Forma Geométrica Inferior Direita */}
      <div 
        className="absolute bottom-0 right-0 w-[50vw] h-[45vh] bg-[#2892cd]"
        style={{
          clipPath: 'polygon(25% 35%, 100% 10%, 100% 100%, 0% 100%)'
        }}
      />

      {/* 4. Glow Neon Radial para Suavização */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#2892cd]/20 rounded-full blur-[120px]" />
    </div>
  );
};

interface HardwareItem {
  id: string;
  nome: string;
  modelo: string;
  quantidade?: number | string;
  categoria: 'computadores' | 'perifericos' | 'iot' | 'rede';
  categoriaLabel: string;
  especificacoes: string[];
  imagem: string;
  alocacao: string;
  descricao?: string;
}

export const Inventario: React.FC = () => {
  const [categoriaAtiva, setCategoriaAtiva] = useState<'todos' | 'computadores' | 'perifericos' | 'iot' | 'rede'>('todos');
  const [busca, setBusca] = useState('');
  const [itemSelecionado, setItemSelecionado] = useState<HardwareItem | null>(null);

  const itensHardware: HardwareItem[] = [
    {
      id: '1',
      nome: 'Dell Inspiron 15 - TI',
      modelo: 'Dell Inspiron 15',
      quantidade: 45,
      categoria: 'computadores',
      categoriaLabel: 'NOTEBOOKS / DESKTOPS',
      especificacoes: ['Sistema Operacional: Windows e Linux', 'Setor: Tecnologia da Informação'],
      imagem: '/inventario/pcs/Dell_Inspiron_TI.webp',
      alocacao: 'Setor de TI',
      descricao: 'Equipamentos de alto desempenho destinados aos desenvolvedores e especialistas da infraestrutura de TI da FastBuy.'
    },
    {
      id: '2',
      nome: 'Dell Inspiron 15 - ADM e Gestão',
      modelo: 'Dell Inspiron 15',
      quantidade: 28,
      categoria: 'computadores',
      categoriaLabel: 'NOTEBOOKS / DESKTOPS',
      especificacoes: ['Sistema Operacional: Windows', 'Setor: ADM e Gestão'],
      imagem: '/inventario/pcs/Dell_Inspiron_Gestao.webp',
      alocacao: 'Setor ADM e Gestão',
      descricao: 'Notebooks corporativos configurados para gestão financeira, processos administrativos e rotinas operacionais.'
    },
    {
      id: '3',
      nome: 'Dell Inspiron 15 - Jurídico',
      modelo: 'Dell Inspiron 15',
      quantidade: 19,
      categoria: 'computadores',
      categoriaLabel: 'NOTEBOOKS / DESKTOPS',
      especificacoes: ['Sistema Operacional: Windows', 'Setor: Jurídico'],
      imagem: '/inventario/pcs/Dell_Inspiron_Juridico.webp',
      alocacao: 'Setor Jurídico',
      descricao: 'Dispositivos focados em segurança da informação, auditoria interna e compliance de contratos.'
    },
    {
      id: '4',
      nome: 'Dell Inspiron 15 - Marketing',
      modelo: 'Dell Inspiron 15',
      quantidade: 10,
      categoria: 'computadores',
      categoriaLabel: 'NOTEBOOKS / DESKTOPS',
      especificacoes: ['Sistema Operacional: Windows', 'Setor: Marketing'],
      imagem: '/inventario/pcs/Dell_Inspiron_Marketing.webp',
      alocacao: 'Setor de Marketing',
      descricao: 'Máquinas com excelente rendimento visual para criação de campanhas, design gráfico e análises de mercado.'
    },
    {
      id: '5',
      nome: 'Dell Inspiron 15 - CPD',
      modelo: 'Dell Inspiron 15',
      quantidade: 8,
      categoria: 'computadores',
      categoriaLabel: 'NOTEBOOKS / DESKTOPS',
      especificacoes: ['Sistema Operacional: Windows', 'Setor: CPD'],
      imagem: '/inventario/pcs/Dell_Inspiron_CPD.webp',
      alocacao: 'Setor CPD',
      descricao: 'Aparelhos dedicados ao monitoramento contínuo do processamento de dados e suporte local.'
    },
    {
      id: '6',
      nome: 'Dell Inspiron 15 - RH',
      modelo: 'Dell Inspiron 15',
      quantidade: 8,
      categoria: 'computadores',
      categoriaLabel: 'NOTEBOOKS / DESKTOPS',
      especificacoes: ['Sistema Operacional: Windows', 'Setor: Recursos Humanos'],
      imagem: '/inventario/pcs/Dell_Inspiron_RH.webp',
      alocacao: 'Setor de RH',
      descricao: 'Computadores voltados para recrutamento, gestão de pessoas e folha de pagamento.'
    },
    {
      id: '7',
      nome: 'Impressora Epson EcoTank L5590',
      modelo: 'Epson L5590',
      quantidade: 5,
      categoria: 'perifericos',
      categoriaLabel: 'IMPRESSORAS',
      especificacoes: ['Multifuncional EcoTank', 'Conectividade de Rede / Wi-Fi', 'Alto rendimento de impressão'],
      imagem: '/inventario/camera/Impressora_Epson.webp',
      alocacao: 'Escritórios / Unidades',
      descricao: 'Impressoras multifuncionais de alto rendimento para impressão rápida de relatórios, notas e documentos operacionais.'
    },
    {
      id: '8',
      nome: 'Câmera IP Intelbras',
      modelo: 'VIPC 1230',
      quantidade: 'Sob Demanda',
      categoria: 'iot',
      categoriaLabel: 'SEGURANÇA / IOT',
      especificacoes: ['Tecnologia PoE', 'Alta Eficiência de Monitoramento', 'Topologia IoT'],
      imagem: '/inventario/camera/Camera_IP.webp',
      alocacao: 'Lojas e Áreas Internas',
      descricao: 'Sistema de monitoramento com tecnologia PoE, garantindo gravação contínua e alta segurança predial.'
    },
    {
      id: '9',
      nome: 'Cartões RFID Whitelabel',
      modelo: 'Whitelabel RFID',
      quantidade: 'Lote Corporativo',
      categoria: 'iot',
      categoriaLabel: 'CONTROLE DE ACESSO',
      especificacoes: ['Excelente Custo-Benefício', 'Alta Eficiência', 'Controle de Acesso'],
      imagem: '/inventario/camera/Cartao_RFID.webp',
      alocacao: 'Funcionários e Colaboradores',
      descricao: 'Cartões de proximidade programáveis para identificação e permissão de entrada em setores restritos.'
    },
    {
      id: '10',
      nome: 'Leitor RFID Intelbras',
      modelo: 'LE 130 MF',
      quantidade: 'Sob Demanda',
      categoria: 'iot',
      categoriaLabel: 'CONTROLE DE ACESSO',
      especificacoes: ['Controle de Acesso', 'Integração para Contabilidade/Logs', 'Leitura MIFARE'],
      imagem: '/inventario/camera/Leitor_RFID.webp',
      alocacao: 'Pontos de Acesso Restrito',
      descricao: 'Dispositivo leitor de frequência MIFARE integrado diretamente à central de Logs de Segurança da empresa.'
    },
    {
      id: '11',
      nome: 'Controladora de Acesso Intelbras',
      modelo: 'CT500',
      quantidade: 'Sob Demanda',
      categoria: 'iot',
      categoriaLabel: 'CONTROLE DE ACESSO',
      especificacoes: ['Tecnologia PoE', 'Alta Eficiência no Gerenciamento', 'Integração de Portas'],
      imagem: '/inventario/camera/Controladora_de_Acesso.webp',
      alocacao: 'Central de Segurança',
      descricao: 'Central gerenciadora capaz de controlar múltiplas portas e travas magnéticas em tempo real.'
    },
    {
      id: '12',
      nome: 'Gravador NVR Intelbras',
      modelo: 'NVD 1432',
      quantidade: 'Sob Demanda',
      categoria: 'iot',
      categoriaLabel: 'SEGURANÇA / IOT',
      especificacoes: ['Atendimento On-Demand', 'Alta Eficiência no Armazenamento', 'Suporte Multi-canais IP'],
      imagem: '/inventario/camera/Gravador_NVR.webp',
      alocacao: 'Data Center / CPD',
      descricao: 'NVR para gravação multi-canal IP com armazenamento redundante e transmissão encriptada.'
    },
    {
      id: '13',
      nome: 'Caixa de Mitigação DDoS (Nomodo)',
      modelo: 'Nomodo Mitigation Box',
      quantidade: 1,
      categoria: 'rede',
      categoriaLabel: 'INFRAESTRUTURA & REDE',
      especificacoes: ['Mitigação de Ataques DDoS', 'Implementação de Scrubbing Center (Sage Networks)', 'Proteção de Borda'],
      imagem: '/inventario/camera/Caixa_de_Mitigacao.webp',
      alocacao: 'Data Center / Borda de Rede',
      descricao: 'Equipamento de segurança avançada para filtragem de tráfego malicioso e prevenção contra quedas por ataques volumétricos.'
    },
    {
      id: '14',
      nome: 'Roteador Cisco Hardware-Based',
      modelo: 'Cisco Enterprise Router',
      quantidade: 1,
      categoria: 'rede',
      categoriaLabel: 'INFRAESTRUTURA & REDE',
      especificacoes: ['Roteador Baseado em Hardware (Cisco)', 'Implementação de SD-WAN (Estrutura de Topologia)', 'Protocolos de Roteamento (ex: HSRP)'],
      imagem: '/inventario/camera/Roteador_Cisco.webp',
      alocacao: 'Core de Rede / Matriz',
      descricao: 'Roteador corporativo responsável pelo backbone de conectividade entre a matriz e as unidades filiais.'
    },
  ];

  const itensFiltrados = itensHardware.filter((item) => {
    const atendeCategoria = categoriaAtiva === 'todos' || item.categoria === categoriaAtiva;
    const atendeBusca = item.nome.toLowerCase().includes(busca.toLowerCase()) || 
                        item.modelo.toLowerCase().includes(busca.toLowerCase()) ||
                        item.categoriaLabel.toLowerCase().includes(busca.toLowerCase());
    return atendeCategoria && atendeBusca;
  });

  const navegarModal = (direcao: 'anterior' | 'proximo') => {
    if (!itemSelecionado) return;
    const listaAtual = itensFiltrados.length > 0 ? itensFiltrados : itensHardware;
    const indiceAtual = listaAtual.findIndex((item) => item.id === itemSelecionado.id);
    
    if (direcao === 'anterior') {
      const novoIndice = indiceAtual > 0 ? indiceAtual - 1 : listaAtual.length - 1;
      setItemSelecionado(listaAtual[novoIndice]);
    } else {
      const novoIndice = indiceAtual < listaAtual.length - 1 ? indiceAtual + 1 : 0;
      setItemSelecionado(listaAtual[novoIndice]);
    }
  };

  return (
    <div className="relative text-slate-100 min-h-screen font-sans selection:bg-[#2892cd] selection:text-white overflow-x-hidden">
      
      {/* COMPONENTE DE FUNDO */}
      <TechBackground />
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-6">
        <div className="max-w-[1440px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[540px] relative z-10">
          
          {/* Conteúdo da Esquerda */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2892cd] animate-pulse" />
              <span className="text-xs font-extrabold text-[#38bdf8] tracking-widest uppercase">
                NOSSA TECNOLOGIA
              </span>
            </div>

            <h1 
              className="text-5xl sm:text-7xl leading-tight tracking-tight text-white"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Inventário de <br />
              Hardware & <br />
              <span className="text-[#38bdf8]">Dispositivos IoT</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
              Mapeamos, organizamos e mantemos atualizados todos os equipamentos das nossas lojas, garantindo performance, segurança e disponibilidade para o crescimento da FastBuy.
            </p>

            {/* Destaques do Hero */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#2892cd]/15 text-[#38bdf8] border border-[#2892cd]/30 shrink-0">
                  <Laptop className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-300 leading-tight">
                  Controle total de ativos
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#2892cd]/15 text-[#38bdf8] border border-[#2892cd]/30 shrink-0">
                  <Settings className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-300 leading-tight">
                  Mais eficiência nas operações
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#2892cd]/15 text-[#38bdf8] border border-[#2892cd]/30 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-300 leading-tight">
                  Suporte e manutenção proativa
                </span>
              </div>
            </div>
          </div>

          {/* Imagem e Banner Flutuante da Direita */}
          <div className="lg:col-span-6 relative h-full min-h-[420px] rounded-2xl overflow-hidden border border-[#2892cd]/30 shadow-2xl shadow-[#2892cd]/10">
            <img decoding="async" width={1280} height={869}
              src="/inventario/template.webp"
              alt="Fachada FastBuy"
              className="w-full h-full object-cover object-center filter brightness-90"
            />
            
            <div className="absolute inset-0 bg-gradient-to-r from-[#080c14] via-transparent to-black/60" />

            <div className="absolute bottom-6 right-6 max-w-xs bg-[#0b1322]/90 backdrop-blur-md p-5 rounded-xl border border-[#2892cd]/30 shadow-2xl">
              <span className="text-[#38bdf8] text-3xl font-serif block leading-none mb-2">“</span>
              <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                Tecnologia que conecta pessoas a um futuro mais digital.
              </p>
              <span className="text-[10px] text-[#38bdf8] font-bold uppercase tracking-wider block mt-3">
                FastBuy • Inovação
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. RESUMO DE QUANTIDADES / MÉTRICAS */}
      <section className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="bg-[#0b1322]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/50 p-5 rounded-xl flex items-center gap-4 transition">
            <div className="p-3 rounded-xl bg-[#2892cd]/10 text-[#38bdf8] border border-[#2892cd]/20 shrink-0">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-white block leading-none mb-1">118</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Computadores Totais</span>
            </div>
          </div>

          <div className="bg-[#0b1322]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/50 p-5 rounded-xl flex items-center gap-4 transition">
            <div className="p-3 rounded-xl bg-[#2892cd]/10 text-[#38bdf8] border border-[#2892cd]/20 shrink-0">
              <Printer className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-white block leading-none mb-1">05</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Impressoras EcoTank</span>
            </div>
          </div>

          <div className="bg-[#0b1322]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/50 p-5 rounded-xl flex items-center gap-4 transition">
            <div className="p-3 rounded-xl bg-[#2892cd]/10 text-[#38bdf8] border border-[#2892cd]/20 shrink-0">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-white block leading-none mb-1">05</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Sistemas IoT & Acesso</span>
            </div>
          </div>

          <div className="bg-[#0b1322]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/50 p-5 rounded-xl flex items-center gap-4 transition">
            <div className="p-3 rounded-xl bg-[#2892cd]/10 text-[#38bdf8] border border-[#2892cd]/20 shrink-0">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-white block leading-none mb-1">02</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Infra / Mitigação & Core</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. BARRA DE FILTROS E BUSCA */}
      <section className="max-w-[1440px] mx-auto px-6 py-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <button
              onClick={() => setCategoriaAtiva('todos')}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all ${
                categoriaAtiva === 'todos'
                  ? 'bg-[#2892cd] text-white shadow-lg shadow-[#2892cd]/20'
                  : 'bg-[#0b1322]/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              Todos os Ativos
            </button>

            <button
              onClick={() => setCategoriaAtiva('computadores')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all ${
                categoriaAtiva === 'computadores'
                  ? 'bg-[#2892cd] text-white shadow-lg shadow-[#2892cd]/20'
                  : 'bg-[#0b1322]/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              <Cpu className="w-4 h-4" />
              Computadores (118)
            </button>

            <button
              onClick={() => setCategoriaAtiva('perifericos')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all ${
                categoriaAtiva === 'perifericos'
                  ? 'bg-[#2892cd] text-white shadow-lg shadow-[#2892cd]/20'
                  : 'bg-[#0b1322]/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              <Printer className="w-4 h-4" />
              Impressoras
            </button>

            <button
              onClick={() => setCategoriaAtiva('iot')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all ${
                categoriaAtiva === 'iot'
                  ? 'bg-[#2892cd] text-white shadow-lg shadow-[#2892cd]/20'
                  : 'bg-[#0b1322]/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              <Radio className="w-4 h-4" />
              IoT & Segurança
            </button>

            <button
              onClick={() => setCategoriaAtiva('rede')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all ${
                categoriaAtiva === 'rede'
                  ? 'bg-[#2892cd] text-white shadow-lg shadow-[#2892cd]/20'
                  : 'bg-[#0b1322]/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              <Network className="w-4 h-4" />
              Rede & Infra
            </button>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Buscar equipamento no inventário"
              placeholder="Buscar no inventário..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full bg-[#0b1322]/80 text-slate-200 text-xs rounded-xl pl-10 pr-4 py-2.5 border border-slate-800 focus:outline-none focus:border-[#2892cd] transition"
            />
          </div>

        </div>
      </section>

      {/* 4. GRID DE CARDS DO INVENTÁRIO */}
      <section className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {itensFiltrados.map((item) => (
            <div
              key={item.id}
              className="bg-[#0b1322]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/60 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-lg hover:shadow-[#2892cd]/10"
            >
              <div>
                <div className="aspect-square w-full bg-[#050912] relative flex items-center justify-center border-b border-slate-800/80 overflow-hidden">
                  <img loading="lazy" decoding="async" width={600} height={600}
                    src={item.imagem}
                    alt={item.nome}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  
                  {item.quantidade && (
                    <div className="absolute top-3 right-3 bg-[#2892cd] text-white font-black text-[11px] px-2.5 py-1 rounded-md shadow-md z-10">
                      Qtd: {item.quantidade}
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <span className="text-[10px] font-black text-[#38bdf8] uppercase tracking-widest block mb-0.5">
                      {item.categoriaLabel}
                    </span>
                    <h3 className="text-base font-bold text-white group-hover:text-[#38bdf8] transition-colors leading-snug">
                      {item.nome}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{item.alocacao}</p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                    <span className="text-[11px] font-bold text-slate-300 block mb-1">
                      Especificações Técnicas
                    </span>
                    {item.especificacoes.map((spec, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-400 leading-tight">
                        <span className="text-[#38bdf8] text-xs leading-none">•</span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button 
                  onClick={() => setItemSelecionado(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38bdf8] hover:text-white transition-colors pt-2 cursor-pointer"
                >
                  <span>Ver detalhes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. BANNER INFERIOR DE PROPÓSITO E GESTÃO */}
      <section className="max-w-[1440px] mx-auto px-6 py-10">
        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#0b1322]/90 min-h-[320px] grid grid-cols-1 lg:grid-cols-12 items-center p-8 sm:p-12 gap-8 shadow-2xl">
          
          <img loading="lazy" decoding="async" width={1280} height={853} 
            src="/epoca/fisica/corredor.webp" 
            alt="Estoque FastBuy" 
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080c14] via-[#080c14]/90 to-transparent pointer-events-none" />

          <div className="relative z-10 lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2892cd]" />
              <span className="text-[11px] font-black text-[#38bdf8] uppercase tracking-widest">
                GESTÃO QUE IMPULSIONA RESULTADOS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Tecnologia organizada<br />
              para uma <span className="text-[#38bdf8]">FastBuy</span> ainda maior.
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm max-w-lg leading-relaxed font-normal">
              Um inventário atualizado é a base para lojas mais eficientes, clientes mais satisfeitos e um futuro com mais possibilidades.
            </p>

            <div className="pt-2">
              <a
                href="/equipe"
                className="inline-flex items-center gap-2.5 bg-[#2892cd] hover:bg-[#1f78aa] text-white font-black px-6 py-3.5 rounded-xl text-xs tracking-wider uppercase transition-all shadow-lg shadow-[#2892cd]/20 active:scale-95"
              >
                <span>CONHEÇA O NOSSO TIME</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-5 grid grid-cols-1 gap-3">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#080c14]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/40 shadow-md transition">
              <div className="p-2.5 rounded-lg bg-[#2892cd]/15 text-[#38bdf8] border border-[#2892cd]/30 shrink-0">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-white tracking-wide uppercase block">
                  MAIS CONTROLE
                </span>
                <span className="text-[11px] text-slate-400">Rastreabilidade completa de equipamentos</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#080c14]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/40 shadow-md transition">
              <div className="p-2.5 rounded-lg bg-[#2892cd]/15 text-[#38bdf8] border border-[#2892cd]/30 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-white tracking-wide uppercase block">
                  MAIS SEGURANÇA
                </span>
                <span className="text-[11px] text-slate-400">Proteção de ativos e rede monitorada</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#080c14]/80 backdrop-blur-md border border-slate-800 hover:border-[#2892cd]/40 shadow-md transition">
              <div className="p-2.5 rounded-lg bg-[#2892cd]/15 text-[#38bdf8] border border-[#2892cd]/30 shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-black text-white tracking-wide uppercase block">
                  MAIS CRESCIMENTO
                </span>
                <span className="text-[11px] text-slate-400">Infraestrutura pronta para expansão</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. FAIXA DE RODAPÉ COM 4 PILARES */}
      <section className="border-t border-slate-800/80 bg-[#050912] py-8 px-6">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0b1322] border border-slate-800/80">
            <div className="p-2.5 rounded-xl bg-[#2892cd]/15 text-[#38bdf8] shrink-0 border border-[#2892cd]/20">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Tecnologia</h4>
              <p className="text-[11px] text-slate-400">em cada detalhe</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0b1322] border border-slate-800/80">
            <div className="p-2.5 rounded-xl bg-[#2892cd]/15 text-[#38bdf8] shrink-0 border border-[#2892cd]/20">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Pessoas</h4>
              <p className="text-[11px] text-slate-400">fazem a diferença</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0b1322] border border-slate-800/80">
            <div className="p-2.5 rounded-xl bg-[#2892cd]/15 text-[#38bdf8] shrink-0 border border-[#2892cd]/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Lojas</h4>
              <p className="text-[11px] text-slate-400">cada vez mais perto</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0b1322] border border-slate-800/80">
            <div className="p-2.5 rounded-xl bg-[#2892cd]/15 text-[#38bdf8] shrink-0 border border-[#2892cd]/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">FastBuy</h4>
              <p className="text-[11px] text-slate-400">sempre em movimento</p>
            </div>
          </div>

        </div>
      </section>

      {/* 7. MODAL DE DETALHES */}
      {itemSelecionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div 
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 min-h-[460px] border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setItemSelecionado(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/10 hover:bg-black/20 text-slate-700 transition"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 bg-[#080c14] relative min-h-[280px] md:min-h-full flex items-center justify-center overflow-hidden">
              <img loading="lazy" decoding="async" width={600} height={600}
                src={itemSelecionado.imagem}
                alt={itemSelecionado.nome}
                className="w-full h-full object-cover filter brightness-90"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {itemSelecionado.quantidade && (
                <div className="absolute top-4 left-4 bg-[#2892cd] text-white font-black text-xs px-3 py-1.5 rounded-md shadow-lg z-10">
                  Qtd: {itemSelecionado.quantidade}
                </div>
              )}

              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <span className="text-[#38bdf8] text-[10px] font-black uppercase tracking-widest block mb-1">
                  {itemSelecionado.categoriaLabel}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none text-white">
                  {itemSelecionado.nome}
                </h2>
                <p className="text-slate-300 text-xs mt-1 font-medium">
                  {itemSelecionado.alocacao}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white text-slate-900">
              <div className="space-y-4">
                <div>
                  <span className="inline-block bg-[#2892cd]/15 text-[#2892cd] font-extrabold text-[11px] px-3 py-1 rounded-full uppercase tracking-wide">
                    {itemSelecionado.categoriaLabel}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-slate-900 leading-tight">
                  {itemSelecionado.nome}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {itemSelecionado.descricao || 'Detalhes e especificações técnicas configuradas para atendimento às demandas operacionais da FastBuy.'}
                </p>

                <div className="pt-3 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                    Especificações:
                  </h4>
                  <ul className="space-y-1.5">
                    {itemSelecionado.especificacoes.map((spec, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="text-[#2892cd] font-bold">•</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-3 mt-6">
                <button
                  onClick={() => navegarModal('anterior')}
                  className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  onClick={() => navegarModal('proximo')}
                  className="w-full py-3 px-4 bg-[#2892cd] hover:bg-[#1f78aa] text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1 shadow-md shadow-[#2892cd]/20"
                >
                  <span>Próxima</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Inventario;