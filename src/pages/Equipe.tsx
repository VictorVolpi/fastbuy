import React from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { 
  Users, 
  BookOpen, 
  Settings, 
  TrendingUp, 
  ArrowDown, 
  ExternalLink, 
  FileText, 
  Download, 
  Linkedin, 
  Github, 
  Mail,
  Zap,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface Integrante {
  id: string;
  nome: string;
  badge: string;
  subtitulo: string;
  descricao: string;
  foto: string;
  tags: string[];
  linkedin?: string;
  github?: string;
  email?: string;
}

interface Referencia {
  id: string;
  codigo: string;
  titulo: string;
  autorAno: string;
  descricao: string;
  link?: string;
}

export const Equipe: React.FC = () => {
  const integrantes: Integrante[] = [
    {
      id: '1',
      nome: 'Arthur Cagnani Nicacio',
      badge: 'Líder do Projeto & Documentação',
      subtitulo: 'Redes e Infraestrutura',
      descricao: 'Responsável pelo planejamento da arquitetura de rede, topologia e implementação das soluções SD-WAN e HSRP.',
      foto: '/equipe/arthur.webp',
      tags: ['SD-WAN', 'HSRP', 'Topologia'],
      linkedin: 'https://www.linkedin.com/in/cagnani-cyber/',
      email: 'arthur@fastbuy.com'
    },
    {
      id: '2',
      nome: 'Eduardo Barbosa Santos',
      badge: 'Líder do Projeto & Documentação',
      subtitulo: 'Segurança da Informação',
      descricao: 'Responsável pela análise de segurança, mitigação de ataques DDoS e elaboração da documentação técnica.',
      foto: '/equipe/eduardo.webp',
      tags: ['DDoS', 'Firewall', 'Segurança'],
      linkedin: 'https://www.linkedin.com/in/barbosa-eduardo13/',
      email: 'eduardo@fastbuy.com'
    },
    {
      id: '3',
      nome: 'Gabriel Gonçalves Marques',
      badge: 'Líder do Projeto & Documentação',
      subtitulo: 'IoT e Dispositivos',
      descricao: 'Responsável pelo inventário de hardware, dispositivos IoT e integração das unidades FastBuy.',
      foto: '/equipe/gabriel.webp',
      tags: ['Inventário', 'IoT', 'Monitoramento'],
      linkedin: 'https://www.linkedin.com/in/gabriel-gon%C3%A7alves-marques-12a30a214/',
      email: 'gabriel@fastbuy.com'
    },
    {
      id: '4',
      nome: 'Julia Roberta de Oliviera Marcolino',
      badge: 'Líder do Projeto & Documentação',
      subtitulo: 'Operações e Suporte',
      descricao: 'Responsável pelos testes, validação da infraestrutura e análise de desempenho da rede.',
      foto: '/equipe/julia.webp',
      tags: ['Testes', 'Performance', 'Suporte'],
      linkedin: 'https://www.linkedin.com/in/jullia-oliveira-36879a1b0/',
      email: 'julia@fastbuy.com'
    },
    {
      id: '5',
      nome: 'Victor Gonçalves Volpi',
      badge: 'Líder do Projeto & Documentação',
      subtitulo: 'Frontend & UX/UI',
      descricao: 'Responsável pela criação e prototipação da interface web interativa do ecossistema de gestão da FastBuy.',
      foto: '/equipe/volpi.webp',
      tags: ['React', 'Tailwind', 'UX/UI'],
      linkedin: 'https://www.linkedin.com/in/victor-volpi/',
      github: 'https://github.com/VictorVolpi',
      email: 'VICTORVOLPIDEV@GMAIL.COM'
    },
  ];

  const referencias: Referencia[] = [
    {
      id: '1',
      codigo: 'REF. 01',
      titulo: '5W1H Analysis Method',
      autorAno: 'SafetyCulture, 2026',
      descricao: 'Metodologia para análise, gestão de processos e resolução de problemas.',
      link: 'https://safetyculture.com/topics/5w1h'
    },
    {
      id: '2',
      codigo: 'REF. 02',
      titulo: 'NBR 14724: Informação e documentação – Trabalhos acadêmicos – Apresentação',
      autorAno: 'ABNT, 2011',
      descricao: 'Diretrizes para padronização e estruturação formal da documentação técnica e acadêmica.',
      link: 'https://www.abnt.org.br/'
    },
    {
      id: '3',
      codigo: 'REF. 03',
      titulo: 'Redes de computadores e a internet: uma abordagem top-down (6ª ed.)',
      autorAno: 'KUROSE, James F.; ROSS, Keith W. — Pearson, 2013',
      descricao: 'Conceitos fundamentais de protocolos de rede, camadas de arquitetura e funcionamento da internet.',
      link: 'https://www.pearson.com/'
    },
    {
      id: '4',
      codigo: 'REF. 04',
      titulo: 'Redes de computadores (5ª ed.)',
      autorAno: 'TANENBAUM, Andrew S.; WETHERALL, David — Pearson, 2011',
      descricao: 'Referência bibliográfica sobre arquitetura de redes, camadas físicas, de enlace e de transporte.',
      link: 'https://www.pearson.com/'
    },
    {
      id: '5',
      codigo: 'REF. 05',
      titulo: 'Manual de Projeto A3: Unidade Curricular de Serviços em Redes Locais',
      autorAno: 'Universidade São Judas Tadeu (USJT), 2026',
      descricao: 'Orientações estruturais e metodológicas para elaboração do Projeto A3.',
      link: 'https://www.usjt.br/'
    },
    {
      id: '6',
      codigo: 'REF. 06',
      titulo: 'Arquitetura de Segurança e Redes Nomodo',
      autorAno: 'Sage Networks, 2026',
      descricao: 'Diretrizes de topologia, segurança e conectividade corporativa.',
      link: 'https://sagenetworks.com.br/'
    },
    {
      id: '7',
      codigo: 'REF. 07',
      titulo: 'What is DDoS? & What is a DNS amplification attack',
      autorAno: 'Akamai Technologies, 2026',
      descricao: 'Análise detalhada de vetores de ataques de negação de serviço e estratégias de mitigação.',
      link: 'https://www.akamai.com/our-thinking/ddos-attacks'
    },
    {
      id: '8',
      codigo: 'REF. 08',
      titulo: 'Entenda o loop de rede e como preveni-lo',
      autorAno: 'GLM TEC, 2026',
      descricao: 'Conceitos de prevenção de loops em comutação e protocolos de redundância em camada 2.',
      link: 'https://glmtec.com.br/'
    },
    {
      id: '9',
      codigo: 'REF. 09',
      titulo: 'EIGRP — Enhanced Interior Gateway Routing Protocol',
      autorAno: 'Cisco Systems, 2026',
      descricao: 'Documentação do protocolo de roteamento dinâmico vetorial avançado.',
      link: 'https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/13669-1.html'
    }
  ];

  const exportarParaPDF = () => {
    const doc = new jsPDF();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(5, 12, 21);
    doc.text('FastBuy — Referências Bibliográficas', 14, 20);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Base técnica e documentação do projeto de infraestrutura', 14, 26);

    const dataTabela = referencias.map((ref) => [
      ref.codigo,
      `${ref.titulo}\nAutor/Ano: ${ref.autorAno}`,
      ref.descricao,
      ref.link || 'N/A'
    ]);

    autoTable(doc, {
      startY: 32,
      head: [['Código', 'Título / Autor', 'Descrição', 'Link / Fonte']],
      body: dataTabela,
      headStyles: {
        fillColor: [5, 12, 21],
        textColor: [251, 191, 36],
        fontStyle: 'bold',
        fontSize: 9
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [51, 65, 85]
      },
      columnStyles: {
        0: { cellWidth: 20, fontStyle: 'bold' },
        1: { cellWidth: 55 },
        2: { cellWidth: 65 },
        3: { cellWidth: 45 }
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      margin: { top: 30 }
    });

    doc.save('FastBuy_Referencias_Bibliograficas.pdf');
  };

  return (
    <div className="bg-[#020617] text-slate-100 min-h-screen font-sans selection:bg-amber-400 selection:text-slate-950 pb-20 overflow-hidden relative">
      {/* Importação da fonte estilo manuscrita para destaque visual */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');
        .font-script {
          font-family: 'Caveat', cursive;
        }
      `}</style>

      {/* 1. HERO SECTION REFORMULADA */}
      <section className="relative overflow-hidden border-b border-sky-900/40 pt-10 pb-20 z-10">
        
        {/* Glows e Luzes Tecnológicas de Fundo */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-sky-500/20 blur-[160px] rounded-full" />
          <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-amber-400/15 blur-[170px] rounded-full" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf80a_1px,transparent_1px),linear-gradient(to_bottom,#38bdf80a_1px,transparent_1px)] bg-[size:32px_32px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Coluna da Esquerda: Textos, Chamada e Métricas */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tag de Topo */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-[11px] font-bold tracking-widest uppercase backdrop-blur-md">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>PESSOAS QUE FAZEM A DIFERENÇA</span>
            </div>

            {/* Título Principal com Estilo Manuscrito */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight">
              Equipe de Desenvolvimento <br />
              <span className="text-slate-300">&amp; </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 font-script text-6xl sm:text-8xl lg:text-9xl font-normal drop-shadow-[0_4px_12px_rgba(251,191,36,0.2)]">
                Referências
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Conheça os alunos responsáveis pela engenharia e pelo desenvolvimento da infraestrutura de rede da FastBuy, além das fontes bibliográficas que fundamentam o projeto.
            </p>

            {/* Botões de Ação */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#membros"
                className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black px-7 py-4 rounded-xl text-xs sm:text-sm flex items-center gap-3 transition-all duration-300 shadow-[0_0_25px_rgba(251,191,36,0.35)] hover:shadow-[0_0_35px_rgba(251,191,36,0.5)] transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Conheça o time</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#referencias"
                className="bg-slate-900/90 backdrop-blur-md hover:bg-slate-800 text-slate-200 border border-sky-500/30 font-bold px-7 py-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 transition shadow-lg shadow-sky-950/50 hover:border-sky-400 cursor-pointer"
              >
                <span>Ver referências</span>
                <ExternalLink className="w-4 h-4 text-sky-400" />
              </a>
            </div>

            {/* Grid de Métricas Flutuantes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-6">
              
              <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-3.5 rounded-2xl flex items-center gap-3 transition group">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-lg font-black text-white block leading-none">5</span>
                  <span className="text-[10px] text-sky-300 block font-medium mt-1">Membros Ativos</span>
                </div>
              </div>

              <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-3.5 rounded-2xl flex items-center gap-3 transition group">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-lg font-black text-white block leading-none">{referencias.length}</span>
                  <span className="text-[10px] text-sky-300 block font-medium mt-1">Referências</span>
                </div>
              </div>

              <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-3.5 rounded-2xl flex items-center gap-3 transition group">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                  <Settings className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-lg font-black text-white block leading-none">6</span>
                  <span className="text-[10px] text-sky-300 block font-medium mt-1">Disciplinas</span>
                </div>
              </div>

              <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-sky-400/50 p-3.5 rounded-2xl flex items-center gap-3 transition group">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-slate-950 transition shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-lg font-black text-white block leading-none">100%</span>
                  <span className="text-[10px] text-sky-300 block font-medium mt-1">Prático</span>
                </div>
              </div>

            </div>

          </div>

          {/* Coluna da Direita: Card de Imagem da Equipe e Badges */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Glows de Fundo da Foto */}
            <div className="absolute inset-0 bg-sky-500/20 blur-2xl rounded-3xl" />

            {/* Container Principal da Foto */}
            <div className="relative w-full rounded-3xl overflow-hidden border border-sky-500/30 bg-slate-900/60 p-2.5 shadow-[0_0_50px_rgba(56,189,248,0.2)] backdrop-blur-md group">
              <img decoding="async" width={1280} height={380}
                src="/equipe/equipe-grupo.jpg"
                alt="Equipe FastBuy reunida"
                className="w-full h-[380px] object-cover rounded-2xl transition duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/20" />

              {/* Tag Inferior na Imagem */}
              <div className="absolute bottom-6 left-6 flex items-center gap-2.5 bg-slate-950/80 backdrop-blur-md border border-sky-500/30 px-4 py-2 rounded-xl">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-black italic text-white tracking-wider">#FastBuy Team</span>
              </div>
            </div>

            {/* Anotação Manuscrita Flutuante */}
            <div className="absolute -top-6 -left-4 text-amber-400 font-script text-3xl sm:text-4xl rotate-[-8deg] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] z-20">
              Juntos conectamos <br />
              <span className="text-white">o amanhã!</span>
            </div>

            {/* Badges do Lado Direito */}
            <div className="hidden sm:flex flex-col gap-3 absolute -right-4 top-1/2 -translate-y-1/2 z-20">
              <div className="bg-slate-950/90 border border-sky-500/40 backdrop-blur-md p-3 rounded-2xl flex items-center gap-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <div className="p-2 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-white block">EXCELÊNCIA</span>
                  <span className="text-[9px] text-sky-300 font-bold block -mt-0.5">ACADÊMICA</span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-sky-500/40 backdrop-blur-md p-3 rounded-2xl flex items-center gap-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <div className="p-2 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-white block">INOVAÇÃO</span>
                  <span className="text-[9px] text-sky-300 font-bold block -mt-0.5">CONTINUA</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. SEÇÃO: MEMBROS DO GRUPO */}
      <section id="membros" className="max-w-[1440px] mx-auto px-6 py-16 scroll-mt-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
            NOSSO TIME
          </span>
          <h2 className="text-3xl font-black text-white">Membros do Grupo</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Estudantes comprometidos com a inovação e a excelência.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 items-stretch">
          {integrantes.map((membro) => (
            <div
              key={membro.id}
              className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 hover:border-amber-400/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-lg"
            >
              <div className="flex flex-col h-full">
                <div className="w-full aspect-square bg-transparent relative overflow-hidden border-b border-slate-800">
                  <img loading="lazy" decoding="async" width={600} height={800}
                    src={membro.foto}
                    alt={membro.nome}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  
                  <div className="absolute top-2.5 left-2.5 bg-amber-400 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider shadow-md z-10 max-w-[85%] truncate">
                    {membro.badge}
                  </div>
                </div>

                <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors leading-snug min-h-[40px] flex items-center">
                      {membro.nome}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-400 truncate">
                      {membro.subtitulo}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed min-h-[64px] line-clamp-4">
                    {membro.descricao}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-800">
                    {membro.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-950 text-slate-300 border border-slate-800 text-[9px] font-medium px-1.5 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 flex items-center gap-3 text-slate-400">
                {membro.linkedin && (
                  <a 
                    href={membro.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    className="hover:text-amber-400 transition"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {membro.github && (
                  <a 
                    href={membro.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="hover:text-amber-400 transition"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {membro.email && (
                  <a 
                    href={`mailto:${membro.email}`} 
                    className="hover:text-amber-400 transition"
                    title="E-mail"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 3. SEÇÃO: REFERÊNCIAS BIBLIOGRÁFICAS */}
      <section id="referencias" className="max-w-[1440px] mx-auto px-6 py-12 pb-20 scroll-mt-6 relative z-10">
        <div className="bg-slate-900/80 backdrop-blur-md border border-sky-500/20 rounded-2xl p-6 sm:p-10 shadow-xl">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-1">
                BASE TÉCNICA
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Referências Bibliográficas
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Fontes fundamentais que embasaram o desenvolvimento do projeto.
              </p>
            </div>

            <button 
              onClick={exportarParaPDF}
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700/80 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>Baixar referências (PDF)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {referencias.map((ref) => (
              <div
                key={ref.id}
                className="bg-slate-950/60 border border-slate-800 hover:border-amber-400/40 p-5 rounded-xl transition flex items-start gap-4 group"
              >
                <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>

                <div className="space-y-1 overflow-hidden">
                  <span className="text-[10px] font-black font-mono text-amber-400 uppercase tracking-widest block">
                    {ref.codigo}
                  </span>
                  <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                    {ref.titulo}
                  </h4>
                  <p className="text-[11px] font-medium text-slate-400">
                    {ref.autorAno}
                  </p>
                  <p className="text-xs text-slate-400 pt-1 leading-relaxed">
                    {ref.descricao}
                  </p>
                  {ref.link && (
                    <a
                      href={ref.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:underline pt-1 cursor-pointer"
                    >
                      <span>Acessar link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Equipe;