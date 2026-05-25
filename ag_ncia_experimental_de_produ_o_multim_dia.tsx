import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Play, 
  Camera, 
  Palette, 
  Volume2, 
  Send, 
  ArrowRight, 
  Menu, 
  X, 
  Check, 
  Layers, 
  Info,
  Maximize2,
  RefreshCw,
  Sliders,
  ChevronRight,
  Tv,
  Users
} from 'lucide-react';

// SVG da Estrela Orgânica do Manual de Identidade Visual
const OrganicStar = ({ className = "w-6 h-6", fill = "currentColor", stroke = "none" }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    fill={fill}
    stroke={stroke}
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M50 5C53 28 68 35 88 38C68 45 62 60 65 85C50 70 38 72 25 90C30 65 15 55 5 45C26 40 35 30 50 5Z" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  
  // States para o Playground de Marca
  const [starSize, setStarSize] = useState(40);
  const [showSafeZone, setShowSafeZone] = useState(true);
  const [brandBg, setBrandBg] = useState('#1E1E1E');
  const [brandLogoStyle, setBrandLogoStyle] = useState('colored');

  // States para o Simulador de Briefing
  const [briefingForm, setBriefingForm] = useState({
    nome: '',
    email: '',
    tipo: 'audiovisual',
    vibe: 'experimental',
    descricao: ''
  });
  const [briefingResult, setBriefingResult] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Paleta de cores oficial do manual
  const colors = {
    verde: '#369936',
    vermelho: '#C81517',
    amarelo: '#EFAC1F',
    laranja: '#E85900',
    azul: '#44ACCB',
    preto: '#1E1E1E',
    branco: '#FFFFFF'
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Projetos baseados no manual e possíveis desdobramentos (como o Ciclo de Debates)
  const portfolioItems = [
    {
      id: 1,
      title: 'Ciclo de Debates',
      category: 'design',
      description: 'Desdobramento do sistema visual para evento acadêmico integrado de debate e cultura.',
      imageBg: 'from-red-600 to-orange-500',
      badge: 'Identidade de Evento',
      year: '2026'
    },
    {
      id: 2,
      title: 'Curta-Metragem "Linguagens"',
      category: 'audiovisual',
      description: 'Exploração experimental das diversas texturas visuais e coexistência de mídias na Bahia.',
      imageBg: 'from-emerald-600 to-teal-500',
      badge: 'Produção de Vídeo',
      year: '2025'
    },
    {
      id: 3,
      title: 'Identidade Sonora Agência',
      category: 'som',
      description: 'Projeto de áudio imersivo, misturando sintetizadores eletrônicos e batidas de percussão tradicionais.',
      imageBg: 'from-blue-600 to-indigo-600',
      badge: 'Sound Design',
      year: '2026'
    },
    {
      id: 4,
      title: 'Ensaios "Olhares Cotidianos"',
      category: 'foto',
      description: 'Documentação fotográfica urbana de Salvador com interferências de arte digital e lambe-lambe.',
      imageBg: 'from-yellow-500 to-red-500',
      badge: 'Fotografia & Colagem',
      year: '2025'
    },
    {
      id: 5,
      title: 'Interface Imersiva IFBA',
      category: 'web',
      description: 'Protótipo web de portfólio interativo focado em acessibilidade e estética jovem moderna.',
      imageBg: 'from-purple-600 to-pink-500',
      badge: 'Web Design',
      year: '2026'
    }
  ];

  // Filtro de Projetos
  const filteredPortfolio = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  // Submissão do Simulador de Briefing
  const handleBriefingSubmit = (e) => {
    e.preventDefault();
    if (!briefingForm.nome || !briefingForm.email) {
      showToast('Por favor, preencha seu nome e e-mail!');
      return;
    }

    // Geração de conceito dinâmica com base nas escolhas
    const conceitos = {
      experimental: 'Abordagem disruptiva e pós-moderna, utilizando sobreposições de vídeo analógico, paletas saturadas do IFBA e texturas sonoras de vanguarda.',
      moderno: 'Estética limpa com tipografia Random Grotesque marcante, alto contraste cromático, transições suaves e foco em narrativa multiplataforma.',
      institucional: 'Conexão refinada com a história do IFBA, paletas integradas com verde e vermelho imponentes, clareza informativa de alta credibilidade estética.'
    };

    const ideiasMídia = {
      audiovisual: 'Vídeo-manifesto de 60 segundos com edição acelerada, cortes rítmicos marcados pelo som e letterings manuais vibrantes.',
      design: 'Kit de identidade expansiva com lambe-lambes digitais, cartazes tipográficos modulares e stickers com a estrela orgânica.',
      som: 'Podcast temático imersivo com paisagens sonoras gravadas em campo combinadas com trilha sonora minimalista.',
      foto: 'Ensaio em retrato conceitual utilizando gelatina colorida com as cores secundárias do manual (Azul e Laranja).'
    };

    setBriefingResult({
      conceito: conceitos[briefingForm.vibe],
      ideia: ideiasMídia[briefingForm.tipo],
      sugestaoCores: briefingForm.vibe === 'experimental' ? ['#C81517', '#E85900', '#1E1E1E'] : ['#369936', '#44ACCB', '#FFFFFF']
    });

    showToast('✨ Briefing Criativo gerado com sucesso pelo Laboratório!');
  };

  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white font-sans selection:bg-[#C81517] selection:text-white overflow-x-hidden">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#C81517] border border-red-500 text-white px-5 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-bounce">
          <Sparkles className="text-yellow-400 w-5 h-5" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Header / Nav */}
      <header className="sticky top-0 z-40 bg-[#1E1E1E]/95 backdrop-blur border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo da Agência baseada na pág 4 & 6 do manual */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="relative">
              <span className="font-extrabold text-xl tracking-tight uppercase leading-none block">
                agência<br/>
                <span className="text-[#369936]">experimental</span>
              </span>
              <div className="absolute -top-1 -right-3">
                <OrganicStar className="w-5 h-5 text-[#C81517] animate-spin-slow" />
              </div>
            </div>
            <div className="h-8 w-[1px] bg-white/20 mx-2 hidden sm:block"></div>
            <span className="text-xs uppercase tracking-[0.2em] text-gray-400 hidden sm:block">
              produção<br/>multimídia
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#conceito" className="text-sm font-medium hover:text-[#369936] transition-colors">Conceito</a>
            <a href="#laboratorio" className="text-sm font-medium hover:text-[#EFAC1F] transition-colors">Laboratório de Marca</a>
            <a href="#portfolio" className="text-sm font-medium hover:text-[#44ACCB] transition-colors">Projetos</a>
            <a href="#briefing" className="text-sm font-medium hover:text-[#E85900] transition-colors">Simulador de Briefing</a>
            <a href="#briefing" className="bg-[#C81517] hover:bg-red-700 text-white text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105">
              Criar Projeto
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white hover:text-[#369936] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1E1E1E] border-t border-white/10 px-6 py-6 space-y-4 absolute top-20 left-0 w-full shadow-2xl animate-fade-in-down">
            <a 
              href="#conceito" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-medium hover:text-[#369936]"
            >
              Conceito
            </a>
            <a 
              href="#laboratorio" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-medium hover:text-[#EFAC1F]"
            >
              Laboratório de Marca
            </a>
            <a 
              href="#portfolio" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-medium hover:text-[#44ACCB]"
            >
              Projetos
            </a>
            <a 
              href="#briefing" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-medium hover:text-[#E85900]"
            >
              Simulador de Briefing
            </a>
            <div className="pt-4 border-t border-white/10">
              <a 
                href="#briefing" 
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center block bg-[#C81517] hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-all"
              >
                Novo Briefing
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-[calc(100vh-80px)] flex items-center py-20 overflow-hidden">
        {/* Background Decorative Blobs & Stars */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#369936]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-[#C81517]/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        {/* Decorative Stars Float */}
        <div className="absolute top-24 right-[15%] text-[#EFAC1F]/20 animate-pulse pointer-events-none hidden lg:block">
          <OrganicStar className="w-24 h-24" />
        </div>
        <div className="absolute bottom-12 left-[12%] text-[#44ACCB]/30 animate-bounce pointer-events-none hidden lg:block">
          <OrganicStar className="w-16 h-16" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-widest text-gray-300">
                <span className="w-2 h-2 rounded-full bg-[#369936] animate-ping"></span>
                Agência Experimental de Produção Multimídia
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white">
                Criar,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#369936] via-[#EFAC1F] to-[#C81517]">
                  experimentar
                </span><br />
                e comunicar.
              </h1>

              <p className="text-lg sm:text-xl text-gray-300 font-light max-w-2xl mx-auto lg:mx-0">
                Onde diferentes linguagens coexistem e se transformam constantemente. Um ecossistema criativo jovem, imersivo e inovador moldado no coração do IFBA.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="#briefing" 
                  className="w-full sm:w-auto px-8 py-4 bg-[#C81517] hover:bg-red-700 text-white rounded-xl font-bold tracking-wide flex items-center justify-center gap-3 transition-all duration-300 hover:translate-x-1"
                >
                  Iniciar um Briefing
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a 
                  href="#laboratorio" 
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-xl font-bold tracking-wide flex items-center justify-center gap-2 transition-all"
                >
                  <Sliders className="w-5 h-5 text-[#EFAC1F]" />
                  Brincar com a Marca
                </a>
              </div>

              {/* Atributos da Marca (Pág 2 do Manual) */}
              <div className="pt-8 border-t border-white/10">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Nossos Cinco Pilares Conceituais:</p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-xs">
                  <span className="px-3 py-1.5 rounded-md bg-[#369936]/15 border border-[#369936]/30 text-[#369936] font-semibold">Juventude</span>
                  <span className="px-3 py-1.5 rounded-md bg-[#C81517]/15 border border-[#C81517]/30 text-[#C81517] font-semibold">Criatividade</span>
                  <span className="px-3 py-1.5 rounded-md bg-[#EFAC1F]/15 border border-[#EFAC1F]/30 text-[#EFAC1F] font-semibold">Imersão</span>
                  <span className="px-3 py-1.5 rounded-md bg-[#44ACCB]/15 border border-[#44ACCB]/30 text-[#44ACCB] font-semibold">Experimentação</span>
                  <span className="px-3 py-1.5 rounded-md bg-[#E85900]/15 border border-[#E85900]/30 text-[#E85900] font-semibold">Inovação</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Visual */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
                
                {/* Rotating External Ring with official colors */}
                <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-spin-slow"></div>
                
                {/* Floating Orbiting Spheres/Stars representing Multimedia Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-[#369936] flex items-center justify-center shadow-lg shadow-[#369936]/50">
                    <Camera className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[#1E1E1E] px-2 py-0.5 rounded border border-white/10">Vídeo</span>
                </div>

                <div className="absolute bottom-4 right-4 flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-[#44ACCB] flex items-center justify-center shadow-lg shadow-[#44ACCB]/50">
                    <Volume2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[#1E1E1E] px-2 py-0.5 rounded border border-white/10">Áudio</span>
                </div>

                <div className="absolute bottom-4 left-4 flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-[#EFAC1F] flex items-center justify-center shadow-lg shadow-[#EFAC1F]/50">
                    <Palette className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[#1E1E1E] px-2 py-0.5 rounded border border-white/10">Design</span>
                </div>

                {/* Central Interactive Star & Circle Core */}
                <div className="w-56 h-56 rounded-full bg-gradient-to-tr from-white/5 to-white/10 border border-white/10 p-8 flex items-center justify-center relative shadow-inner group hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-4 rounded-full border border-[#C81517]/20 group-hover:border-[#C81517]/40 transition-colors"></div>
                  <OrganicStar className="w-32 h-32 text-[#C81517] drop-shadow-[0_0_25px_rgba(200,21,23,0.4)] animate-pulse transition-transform group-hover:rotate-12 duration-500" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Conceito & Sobre Section (Baseado nas págs 2 e 3 do manual) */}
      <section id="conceito" className="py-24 bg-black/30 border-t border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Brand Metaphor */}
            <div className="space-y-6">
              <div className="aspect-square bg-gradient-to-br from-[#1E1E1E] to-[#2a2a2a] rounded-3xl p-8 border border-white/15 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                {/* Decorative Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
                
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#EFAC1F] font-bold">Estética & Conceito</span>
                    <h4 className="text-2xl font-bold mt-1">A Estrela Orgânica</h4>
                  </div>
                  <OrganicStar className="w-12 h-12 text-[#C81517] animate-pulse" />
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm text-gray-300 italic">
                      "A estrela faz referência tanto à valorização das produções multimidiáticas quanto ao imaginário coletivo das estrelas do cinema, da música e das artes visuais, aproximando a marca do universo criativo que ela representa."
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-[#369936]" /> Rigidez Técnica</span>
                    <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-[#C81517]" /> Expressão Autoral</span>
                  </div>
                </div>

                {/* Color accents blocks */}
                <div className="flex gap-2 relative z-10">
                  <div className="h-4 w-full rounded bg-[#369936]"></div>
                  <div className="h-4 w-full rounded bg-[#C81517]"></div>
                  <div className="h-4 w-full rounded bg-[#EFAC1F]"></div>
                  <div className="h-4 w-full rounded bg-[#E85900]"></div>
                  <div className="h-4 w-full rounded bg-[#44ACCB]"></div>
                </div>
              </div>
            </div>

            {/* Narrative Content */}
            <div className="space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#369936] font-bold">Origem & Identidade</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 leading-tight">
                  A fusão entre o técnico e o experimental.
                </h2>
              </div>

              <div className="space-y-6 text-gray-300 font-light leading-relaxed">
                <p>
                  A identidade visual da <strong className="text-white font-semibold">Agência Experimental de Produção Multimídia</strong> nasce da união estética com a instituição do <strong className="text-white font-semibold">IFBA</strong>, gerando pertencimento e contemporaneidade imediatos.
                </p>
                <p>
                  A composição mistura uma tipografia de estrutura mais rígida e moderna com interferências orgânicas, traços manuais e elementos fluidos, criando um contraste marcante de forte personalidade visual.
                </p>
                <p>
                  Esta relação contínua reforça o nosso propósito diário: unir inteligência estratégica, inovação tecnológica e expressão artística autoral em uma identidade única e memorável.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div>
                  <h5 className="text-3xl font-extrabold text-[#EFAC1F]">100%</h5>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">Estudantil e Autoral</p>
                </div>
                <div>
                  <h5 className="text-3xl font-extrabold text-[#44ACCB]">IFBA</h5>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">Conexão Institucional</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Laboratório de Marca / Playground (Pág 5, 6 e 7 do manual) */}
      <section id="laboratorio" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#C81517] font-bold">Laboratório de Teste</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold">Playground da Identidade</h2>
            <p className="text-gray-300 font-light">
              Experimente as diretrizes e regras visuais do manual. Altere as cores de fundo, ajuste a escala da margem de segurança e explore a flexibilidade cromática da agência.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Control Panel (4 Cols) */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-8">
              
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-[#EFAC1F]" />
                  <h3 className="font-bold text-lg">Ajustes Dinâmicos</h3>
                </div>

                {/* 1. Background Color Selection */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest text-gray-400 block font-semibold">Cor de Fundo (Fundo da Agência)</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(colors).map(([name, hex]) => (
                      <button
                        key={name}
                        onClick={() => setBrandBg(hex)}
                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 relative ${brandBg === hex ? 'border-white scale-105' : 'border-transparent'}`}
                        style={{ backgroundColor: hex }}
                        title={name}
                      >
                        {brandBg === hex && <span className="absolute inset-0 m-auto w-1.5 h-1.5 bg-white rounded-full"></span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Logo Contrast Style */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest text-gray-400 block font-semibold">Estilo de Cores do Logo</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setBrandLogoStyle('colored')}
                      className={`px-3 py-2 text-xs rounded-lg font-bold border transition-all ${brandLogoStyle === 'colored' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/5'}`}
                    >
                      Colorido Oficial
                    </button>
                    <button
                      onClick={() => setBrandLogoStyle('monochrome')}
                      className={`px-3 py-2 text-xs rounded-lg font-bold border transition-all ${brandLogoStyle === 'monochrome' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/5'}`}
                    >
                      Branco / Escuro
                    </button>
                  </div>
                </div>

                {/* 3. Safe Zone Slider (Pág 7 do manual: "Margem de aplicação definida a partir da estrela") */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold flex items-center gap-1">
                      Margem de Proteção (Respiro)
                    </label>
                    <span className="text-xs font-mono text-gray-300">{starSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={starSize}
                    onChange={(e) => setStarSize(Number(e.target.value))}
                    className="w-full accent-[#C81517] bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-[10px] text-gray-400">
                    <span>Mínimo</span>
                    <button 
                      onClick={() => setShowSafeZone(!showSafeZone)} 
                      className={`underline hover:text-white ${showSafeZone ? 'text-[#369936]' : ''}`}
                    >
                      {showSafeZone ? 'Ocultar Guia Visual' : 'Mostrar Guia Visual'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Note derived from Manual Page 7 */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#EFAC1F] font-bold">
                  <Info className="w-4 h-4 flex-shrink-0" />
                  <span>Regra da Estrela</span>
                </div>
                <p className="text-[11px] text-gray-300 leading-relaxed font-light">
                  A margem de segurança corresponde à multiplicação do símbolo da estrela nos quatro lados da composição, evitando interferências visuais.
                </p>
              </div>

            </div>

            {/* Interactive Canvas Viewport (8 Cols) */}
            <div className="lg:col-span-8 flex flex-col justify-between bg-black/40 border border-white/10 rounded-3xl overflow-hidden min-h-[400px]">
              
              {/* Top info bar */}
              <div className="px-6 py-4 border-b border-white/10 bg-[#1E1E1E] flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Canvas Interativo
                </span>
                <button 
                  onClick={() => {
                    setBrandBg('#1E1E1E');
                    setBrandLogoStyle('colored');
                    setStarSize(40);
                    setShowSafeZone(true);
                  }}
                  className="flex items-center gap-1 text-[#EFAC1F] hover:underline"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Redefinir
                </button>
              </div>

              {/* Main Visual Arena */}
              <div 
                className="flex-1 flex items-center justify-center p-12 transition-all duration-300 relative overflow-hidden"
                style={{ backgroundColor: brandBg }}
              >
                
                {/* Safe zone visual overlays */}
                {showSafeZone && (
                  <div 
                    className="absolute border border-dashed border-white/30 rounded-xl transition-all pointer-events-none flex items-center justify-center"
                    style={{
                      top: `${starSize}px`,
                      bottom: `${starSize}px`,
                      left: `${starSize}px`,
                      right: `${starSize}px`,
                    }}
                  >
                    {/* Corner Stars visualizing safe boundary multiplication */}
                    <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
                      <OrganicStar className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">
                      <OrganicStar className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2">
                      <OrganicStar className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2">
                      <OrganicStar className="w-4 h-4 text-white/50" />
                    </div>
                    <span className="text-[10px] text-white/40 uppercase tracking-widest absolute -bottom-5">Área de Proteção Recomendada</span>
                  </div>
                )}

                {/* The Brand Lockup (Simulated page 4 brand composition) */}
                <div className="text-center relative z-10 select-none">
                  {brandLogoStyle === 'colored' ? (
                    <div className="space-y-2">
                      <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-none text-white">
                        agência
                      </h3>
                      <h4 className="text-2xl sm:text-4xl font-extrabold tracking-normal text-[#369936] uppercase leading-none">
                        experimental
                      </h4>
                      <div className="flex items-center justify-center gap-3 mt-2">
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-white uppercase">de</span>
                        {/* Core emblem star of the brand logo */}
                        <div className="p-1 rounded bg-[#C81517] animate-pulse">
                          <OrganicStar className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </div>
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-[#44ACCB] uppercase">multimídia</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {/* Monochrome style */}
                      <h3 className={`text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-none ${brandBg === '#FFFFFF' ? 'text-black' : 'text-white'}`}>
                        agência
                      </h3>
                      <h4 className={`text-2xl sm:text-4xl font-extrabold tracking-normal uppercase leading-none ${brandBg === '#FFFFFF' ? 'text-gray-800' : 'text-gray-200'}`}>
                        experimental
                      </h4>
                      <div className="flex items-center justify-center gap-3 mt-2">
                        <span className={`text-lg sm:text-xl font-bold tracking-tight uppercase ${brandBg === '#FFFFFF' ? 'text-black' : 'text-white'}`}>de</span>
                        <div className={`p-1 rounded ${brandBg === '#FFFFFF' ? 'bg-black' : 'bg-white'}`}>
                          <OrganicStar className={`w-6 h-6 sm:w-8 sm:h-8 ${brandBg === '#FFFFFF' ? 'text-white' : 'text-black'}`} />
                        </div>
                        <span className={`text-lg sm:text-xl font-bold tracking-tight uppercase ${brandBg === '#FFFFFF' ? 'text-black' : 'text-white'}`}>multimídia</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Details and Specs on bottom */}
              <div className="px-6 py-4 border-t border-white/10 bg-[#191919] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-gray-400">
                <div>
                  <span className="block text-[10px] uppercase text-gray-500 font-bold">Tipografia Principal:</span>
                  <span className="text-white font-medium">Random Grotesque Std Bold</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-gray-500 font-bold">Elemento Símbolo:</span>
                  <span className="text-white font-medium">Estrela de de (Orgânica)</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[10px] uppercase text-gray-500 font-bold">Resolução Recomendada:</span>
                  <span className="text-white font-medium">Mín. 150px em digital</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Projetos & Aplicações (Pág 9 e 11 do manual) */}
      <section id="portfolio" className="py-24 bg-[#181818] border-t border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#44ACCB] font-bold">Aplicações Reais</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">Universo de Produções</h2>
              <p className="text-gray-400 max-w-2xl font-light">
                O ecossistema visual da agência é flexível e expansivo, adaptando-se a diversos projetos e eventos vinculados à produção acadêmica e corporativa.
              </p>
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'design', label: 'Design & Eventos' },
                { id: 'audiovisual', label: 'Vídeo' },
                { id: 'som', label: 'Áudio' },
                { id: 'foto', label: 'Fotografia' },
                { id: 'web', label: 'Digital' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs rounded-full font-bold uppercase tracking-wider transition-all duration-300 ${activeCategory === cat.id ? 'bg-[#44ACCB] text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPortfolio.map(project => (
              <div 
                key={project.id} 
                className="group bg-[#1E1E1E] rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all duration-300 hover:-translate-y-2 shadow-xl"
              >
                {/* Visual Area */}
                <div className={`aspect-video w-full bg-gradient-to-tr ${project.imageBg} p-8 flex flex-col justify-between relative overflow-hidden`}>
                  {/* Grid element pattern */}
                  <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
                  
                  <div className="flex justify-between items-start relative z-10">
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-black/60 text-white rounded backdrop-blur">
                      {project.badge}
                    </span>
                    <span className="text-xs font-mono font-bold text-white/80">{project.year}</span>
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    {/* Custom Organic Star decoration based on project brand */}
                    <OrganicStar className="w-10 h-10 text-white/30 group-hover:scale-110 transition-transform" />
                    
                    {project.category === 'design' && (
                      <span className="text-xl font-extrabold uppercase font-serif tracking-tight text-white/95">
                        Ciclo
                      </span>
                    )}
                  </div>
                </div>

                {/* Info details */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-extrabold group-hover:text-[#44ACCB] transition-colors">{project.title}</h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{project.description}</p>
                  
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase text-[#44ACCB]">
                    <span>Ver Estudo de Caso</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Simulador de Briefing - Gerador Interativo */}
      <section id="briefing" className="py-24 relative overflow-hidden">
        {/* Colorful backdrop light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C81517]/5 rounded-full blur-[180px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Form Side */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest text-[#EFAC1F] font-bold">Co-criação</span>
                  <h2 className="text-3xl font-extrabold">Simule o seu Projeto</h2>
                  <p className="text-sm text-gray-300 font-light">
                    Quer experimentar e comunicar conosco? Selecione suas preferências estéticas e de mídia para gerar na hora um rascunho de conceito guiado pela agência.
                  </p>
                </div>

                <form onSubmit={handleBriefingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-400 block font-bold">Seu Nome / Marca</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Evento IFBA"
                        value={briefingForm.nome}
                        onChange={(e) => setBriefingForm({...briefingForm, nome: e.target.value})}
                        className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C81517] transition-all text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-400 block font-bold">E-mail para Retorno</label>
                      <input 
                        type="email" 
                        placeholder="contato@exemplo.com"
                        value={briefingForm.email}
                        onChange={(e) => setBriefingForm({...briefingForm, email: e.target.value})}
                        className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C81517] transition-all text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-400 block font-bold">Principal Mídia Desejada</label>
                      <select 
                        value={briefingForm.tipo}
                        onChange={(e) => setBriefingForm({...briefingForm, tipo: e.target.value})}
                        className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C81517] transition-all text-white"
                      >
                        <option value="audiovisual">Vídeo (Audiovisual)</option>
                        <option value="design">Design / Identidade Visual</option>
                        <option value="som">Podcasts & Áudio</option>
                        <option value="foto">Fotografia Coletiva</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-400 block font-bold">Atmosfera Estética (Vibe)</label>
                      <select 
                        value={briefingForm.vibe}
                        onChange={(e) => setBriefingForm({...briefingForm, vibe: e.target.value})}
                        className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C81517] transition-all text-white"
                      >
                        <option value="experimental">Super Experimental / Jovem</option>
                        <option value="moderno">Moderno & Minimalista</option>
                        <option value="institucional">Institucional Equilibrado (IFBA)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 block font-bold">Objetivo Curto do Projeto</label>
                    <textarea 
                      rows="3"
                      placeholder="Descreva brevemente o que você gostaria de construir com os estudantes..."
                      value={briefingForm.descricao}
                      onChange={(e) => setBriefingForm({...briefingForm, descricao: e.target.value})}
                      className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-[#C81517] transition-all text-white"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#C81517] hover:bg-red-700 text-white font-bold rounded-xl tracking-wider uppercase text-xs flex items-center justify-center gap-2 transition-all hover:scale-102"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                    Gerar Conceito & Enviar Proposta
                  </button>
                </form>
              </div>

              {/* Dynamic Result Side (5 Cols) */}
              <div className="lg:col-span-5 h-full flex flex-col justify-between">
                {briefingResult ? (
                  <div className="bg-[#1E1E1E] border border-[#C81517]/30 rounded-2xl p-6 space-y-6 animate-fade-in relative overflow-hidden">
                    {/* Glowing highlight in corner */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#C81517]/10 rounded-full blur-xl"></div>
                    
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#C81517]/10 text-[#C81517]">
                        <OrganicStar className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-gray-200">Proposta de Conceito</h4>
                        <span className="text-[10px] uppercase text-gray-500 font-mono">ID: {Math.floor(1000 + Math.random() * 9000)}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#EFAC1F] block mb-1">Direcionamento Criativo:</span>
                        <p className="text-xs text-gray-300 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/5 font-light">
                          {briefingResult.conceito}
                        </p>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#44ACCB] block mb-1">Ideia do Produto Multimídia:</span>
                        <p className="text-xs text-gray-300 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/5 font-light">
                          {briefingResult.ideia}
                        </p>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#369936] block mb-2">Paleta Sugerida pelo Manual:</span>
                        <div className="flex items-center gap-2">
                          {briefingResult.sugestaoCores.map((color, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded border border-white/5">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
                              <span className="text-[9px] font-mono font-bold text-gray-400 uppercase">{color}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 text-[11px] text-gray-400 flex items-center justify-between">
                      <span>Proposta enviada para análise!</span>
                      <span className="text-[#369936] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Ativo
                      </span>
                    </div>

                  </div>
                ) : (
                  <div className="h-full min-h-[300px] border border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 text-gray-400">
                    <div className="p-4 rounded-full bg-white/5 text-[#EFAC1F]">
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Aguardando Escolha</h4>
                      <p className="text-xs text-gray-400 font-light mt-1 max-w-xs">
                        Preencha o formulário ao lado para simular o conceito da Agência e ver a ideia aparecer aqui.
                      </p>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Footer (Pág 13 do manual) */}
      <footer className="bg-black/60 border-t border-white/10 pt-16 pb-12 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            
            {/* Column 1 - Brand concept summary */}
            <div className="space-y-4">
              <a href="#inicio" className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight uppercase leading-none block">
                  agência<br/>
                  <span className="text-[#369936]">experimental</span>
                </span>
                <OrganicStar className="w-4 h-4 text-[#C81517]" />
              </a>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Este projeto foi desenvolvido com o objetivo de representar a criatividade, a diversidade e o caráter experimental que fazem parte da essência do curso de Produção Multimídia.
              </p>
            </div>

            {/* Column 2 - Quick Navigation */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-white font-bold">Navegação</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#inicio" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#conceito" className="hover:text-white transition-colors">Manifesto</a></li>
                <li><a href="#laboratorio" className="hover:text-white transition-colors">Laboratório de Marca</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Galeria de Projetos</a></li>
              </ul>
            </div>

            {/* Column 3 - Course Connection */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-white font-bold">O Curso</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                Produção Multimídia no IFBA.<br />
                Um espaço plural, dinâmico e criativo de encontro de diferentes culturas soteropolitanas e baianas.
              </p>
            </div>

            {/* Column 4 - Contact Info & Socials */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-white font-bold">Contato & Endereço</h4>
              <ul className="space-y-2 text-xs text-gray-400 font-light">
                <li>Instituto Federal da Bahia - IFBA</li>
                <li>Salvador - Bahia, Brasil</li>
                <li>agencia.multimidia@ifba.edu.br</li>
              </ul>
            </div>

          </div>

          {/* Bottom copyright alignment */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Agência Experimental de Produção Multimídia. Todos os direitos reservados ao IFBA.</p>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#EFAC1F]">Desenvolvido com energia e colaboração</span>
              <OrganicStar className="w-3.5 h-3.5 text-[#C81517]" />
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}