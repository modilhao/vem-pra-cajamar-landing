"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Componente Accordion Institucional
const AccordionInstitucional = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        <div>
          <h3 className="font-heading text-xl font-semibold text-[var(--primary-blue)] mb-2">
            Conheça o Vem Pra Cajamar
          </h3>
          <p className="text-[var(--neutral-gray-600)] text-sm">
            Saiba mais sobre nossa iniciativa e como conectamos oportunidades em Cajamar
          </p>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0 ml-4"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="accordion-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-4 text-[var(--neutral-gray-700)] leading-relaxed">
              <p>
                No <span className="font-semibold text-[var(--primary-blue)]">Vem Pra Cajamar</span>, acreditamos que grandes projetos surgem quando visão, propósito e conexões se unem.
              </p>
              <p>
                Somos uma <span className="font-semibold">iniciativa independente</span> que atua em sinergia com o setor público, o mercado imobiliário e o ambiente corporativo, promovendo oportunidades que impulsionam Cajamar como um dos polos mais estratégicos e promissores do Estado de São Paulo.
              </p>
              <p>
                Nosso papel é facilitar o encontro entre <span className="font-semibold">investidores, empresas e proprietários de áreas</span> com alto potencial, oferecendo informação qualificada, curadoria técnica e relacionamento ético.
              </p>
              <p>
                Mais do que apresentar imóveis, abrimos caminhos para <span className="font-semibold text-[var(--secondary-orange)]">decisões seguras</span>, sustentadas por experiência, transparência e confiança.
              </p>
              <p>
                Com uma rede sólida de relacionamentos e profundo conhecimento do território, o <span className="font-semibold text-[var(--primary-blue)]">Vem Pra Cajamar</span> entrega o que mais importa no mundo dos grandes investimentos: <span className="font-semibold">credibilidade, agilidade e visão de futuro</span>.
              </p>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg font-semibold text-[var(--secondary-orange)] pt-2"
              >
                Transformamos conexões em realizações. E oportunidades, em legado.
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Componente para contador animado
const AnimatedCounter = ({ target, label }: { target: string; label: string }) => {
  const [count, setCount] = useState("0");
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      // Extrair número do target para animação
      const numericValue = target.match(/[\d,\.]+/)?.[0];
      if (numericValue) {
        const cleanNumber = parseFloat(numericValue.replace(/[,\.]/g, ''));
        let current = 0;
        const increment = cleanNumber / 60; // 60 frames para 1 segundo
        const timer = setInterval(() => {
          current += increment;
          if (current >= cleanNumber) {
            setCount(target);
            clearInterval(timer);
          } else {
            // Formatar número baseado no target original
            if (target.includes('%')) {
              setCount(`${Math.floor(current)}%`);
            } else if (target.includes('mil')) {
              setCount(`${Math.floor(current / 1000)}mil`);
            } else if (target.includes('º')) {
              setCount(`${Math.floor(current)}º`);
            } else {
              setCount(Math.floor(current).toLocaleString());
            }
          }
        }, 16); // ~60fps

        return () => clearInterval(timer);
      } else {
        setCount(target);
      }
    }
  }, [inView, target]);

  return (
    <div ref={ref}>
      <div className="text-4xl sm:text-5xl font-bold">{count}</div>
      <div className="mt-1 text-sm text-white/90 font-medium">{label}</div>
    </div>
  );
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [typewriterText, setTypewriterText] = useState("");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const fullText = "Vem pra Cajamar";

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypewriterText(fullText);
      return;
    }

    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypewriterText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  // Animation variants for reduced motion
  const getAnimationProps = (defaultProps: Record<string, unknown>) => {
    if (prefersReducedMotion) {
      return {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        whileInView: { opacity: 1 },
        transition: { duration: 0 }
      };
    }
    return defaultProps;
  };

  return (
    <div className="font-sans min-h-screen">
      {/* Header */}
      <motion.header
          {...getAnimationProps({
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, ease: "easeOut" }
          })}
          className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/5"
        >
        <div className="container px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center">
            <Image 
              src="/logo.png" 
              alt="Vem Pra Cajamar" 
              width={120} 
              height={40} 
              className="h-8 w-auto"
            />
          </a>
          
          {/* Lado direito: Menu Hambúrguer + Botão WhatsApp */}
          <div className="flex items-center gap-4">
            {/* Menu Hambúrguer */}
            <button
              onClick={toggleMenu}
              className="flex flex-col items-center justify-center w-8 h-8 space-y-1.5 transition-all duration-300 ease-in-out"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              aria-controls="main-menu"
              aria-haspopup="true"
            >
              <span 
                className={`block w-6 h-0.5 bg-[var(--primary-blue)] transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span 
                className={`block w-6 h-0.5 bg-[var(--primary-blue)] transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span 
                className={`block w-6 h-0.5 bg-[var(--primary-blue)] transition-all duration-300 ease-in-out ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>

            {/* Botão WhatsApp */}
            <motion.a
              href={`https://wa.me/5511999444634?text=${encodeURIComponent("Olá! Tenho interesse em conhecer as oportunidades de investimento em Cajamar. Gostaria de conversar com um especialista.")}`}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="whatsapp_click"
              whileHover={{ 
                scale: 1.05,
                y: -2,
                boxShadow: "0 10px 25px rgba(255, 107, 53, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-md bg-[var(--secondary-orange)] text-white px-3 py-2 text-sm font-medium hover:bg-[var(--primary-blue)] transition-colors duration-200"
            >
              Falar no WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-full left-0 right-0 bg-white backdrop-blur border-b border-black/10"
            >
          <nav id="main-menu" className="container px-4 py-4">
            <div className="flex flex-col space-y-3">
              <a 
                href="#sobre" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Quem Somos
              </a>
              <a 
                href="#institucional" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Nossa Missão
              </a>
              <a 
                href="#progredindo" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Cajamar em Números
              </a>
              <a 
                href="#estrutura-economica" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Estrutura Econômica
              </a>
              <a 
                href="#setores" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Principais Setores
              </a>
              <a 
                href="#oportunidades" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Oportunidades
              </a>
              <a 
                href="#contato" 
                className="text-sm text-[var(--primary-blue)] hover:text-[var(--secondary-orange)] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </a>
            </div>
          </nav>
        </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main>
        {/* Hero */}
        <section id="hero" className="relative h-[85vh] min-h-[560px] w-full overflow-hidden bg-[var(--primary-blue)]">
          {/* Vídeo de background (placeholder) */}
          <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster="/Prologis-Cajamar-III-aerials.jpg">
            <source src="/20251021_1059_New%20Video_simple_compose_01k83h1hwnfjvvt39t655hg7bp.mp4" type="video/mp4" />
          </video>
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />
          {/* Conteúdo */}
          <div className="relative z-10 container px-4 h-full flex items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="max-w-3xl text-white"
            >
              <h1 className="font-heading text-[64px] sm:text-[72px] font-bold leading-[1.1] tracking-tight">
                {typewriterText}
                <span className="animate-pulse">|</span>
              </h1>
              {/* Traço decorativo abaixo do título */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
                aria-hidden 
                className="mt-6 h-[2px] bg-white/80" 
              />
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.0, ease: "easeOut" }}
                className="mt-6 font-heading text-2xl sm:text-3xl font-semibold"
              >
                O Destino certo pra investir
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.3, ease: "easeOut" }}
                className="mt-6 text-lg text-white"
              >
                Conectamos investidores, empresários e proprietários de terra e galpões no principal Hub Logístico da América Latina
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Seção Emocional - Sobre o Vem Pra Cajamar */}
        <motion.section 
          id="sobre" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-[#0f141b] text-white py-16"
        >
          <div className="container px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
                className="font-heading text-3xl sm:text-4xl font-bold text-[var(--secondary-orange)] mb-8"
              >
                Quem Somos
              </motion.h2>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="space-y-6 text-lg text-white/90 leading-relaxed"
              >
                <p>
                  O <span className="font-semibold text-[var(--secondary-orange)]">Vem Pra Cajamar</span> nasceu da união entre experiência, propósito e visão de futuro.
                </p>
                <p>
                  Conectamos quem acredita no potencial de Cajamar — <span className="font-semibold text-white">empresários, investidores e proprietários</span> — em um ambiente de confiança, profissionalismo e visão compartilhada.
                </p>
                <motion.p 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="text-xl font-semibold text-[var(--secondary-orange)]"
                >
                  Aqui, cada conexão é uma oportunidade para construir o futuro.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Busca por localização ou CEP */}
        <motion.section 
          id="busca" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-[#0f141b] py-12"
        >
          <div className="container px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl relative"
            >
              <motion.input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Deixe seu e-mail para receber ofertas"
                whileFocus={{ 
                  scale: 1.02,
                  boxShadow: "0 0 0 3px rgba(0, 128, 255, 0.2)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-full h-12 rounded-full bg-white shadow px-5 pr-16 text-sm placeholder:text-[#6C757D] transition-all duration-200"
                aria-label="Deixe seu e-mail para receber ofertas"
                required
              />
              <motion.button
                type="button"
                aria-label="Cadastrar"
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5
                }}
                whileTap={{ scale: 0.9 }}
                animate={{ 
                  boxShadow: [
                    "0 0 0 0 rgba(0, 128, 255, 0.4)",
                    "0 0 0 10px rgba(0, 128, 255, 0)",
                    "0 0 0 0 rgba(0, 128, 255, 0.4)"
                  ]
                }}
                transition={{ 
                  boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  scale: { type: "spring", stiffness: 300, damping: 20 },
                  rotate: { type: "spring", stiffness: 300, damping: 20 }
                }}
                className="absolute inset-y-0 right-0 m-1 h-10 w-10 rounded-full flex items-center justify-center bg-gradient-to-r from-[var(--primary-blue-light)] to-[var(--secondary-orange)] shadow"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2"></circle>
                  <path d="M20 20L16.65 16.65" stroke="white" strokeWidth="2" strokeLinecap="round"></path>
                </svg>
              </motion.button>
            </motion.div>
          </div>
        </motion.section>

        {/* Indicadores unificados: Progredindo Juntos + Cajamar em números */}
        <motion.section 
          id="progredindo" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative bg-[#0f141b] text-white py-20 overflow-hidden"
        >
          {/* efeito radial/"mapa" simples */}
          <div className="pointer-events-none absolute inset-0 opacity-20" style={{
            background:
              "radial-gradient(circle at 60% 40%, rgba(0,128,255,0.25), transparent 60%), radial-gradient(circle at 20% 70%, rgba(255,107,53,0.15), transparent 55%)",
          }} />
          <div className="relative container px-4">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold">Progredindo Juntos</h2>
              <p className="mt-3 text-white/80 text-sm sm:text-base">
                Seja você investidor, empresário ou proprietário, impulsionamos negócios em Cajamar com visão estratégica e execução eficiente. Indicadores de referência evidenciam produtividade, crescimento e estrutura econômica.
              </p>
            </div>

            {/* KPIs principais (sem duplicações) */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { n: "R$ 287,4 mil", l: "PIB per capita", d: "Alta produtividade por habitante, indicando eficiência e renda acima da média regional." },
                { n: "+69,7%", l: "Crescimento do PIB (5 anos)", d: "Ritmo acelerado de expansão sustentada, reforçando potencial de retorno sobre investimentos." },
                { n: "~14.421", l: "Empresas ativas", d: "Rede empresarial consolidada que facilita integração na cadeia produtiva e parcerias B2B." },
                { n: "80,2%", l: "Participação do setor de Serviços", d: "Predominância logística, transporte e armazenagem — vocação como hub regional." },
                { n: "~92,7 mil", l: "Habitantes" },
                { n: "7º", l: "em crescimento regional" },
              ].map((kpi, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="text-center"
                >
                  <AnimatedCounter target={kpi.n} label={kpi.l} />
                  {kpi.d && <p className="mt-2 text-xs sm:text-sm text-white/70">{kpi.d}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Seção antiga 'Progredindo Juntos' removida após unificação */}

        {/* Estrutura econômica */}
        <section id="estrutura-economica" className="bg-[#0f141b] text-white py-16">
          <div className="container px-4">
            <h3 className="font-heading text-2xl font-bold">Estrutura econômica</h3>
            <p className="mt-2 text-white/80 text-sm">Serviços é o principal componente do valor adicionado ao PIB, seguido por Indústria.</p>
            <div className="mt-6">
              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-[var(--primary-blue-light)]" style={{ width: "80.2%" }}></div>
                <div className="h-full bg-[var(--secondary-orange)]" style={{ width: "16.9%" }}></div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[var(--primary-blue-light)]"></span>
                  Serviços 80,2%
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[var(--secondary-orange)]"></span>
                  Indústria 16,9%
                </span>
              </div>
              <p className="mt-4 text-white/70 text-sm">Logística, transporte e atividades diversas como motor da economia; indústria diversificada com grandes players.</p>
            </div>
          </div>
        </section>

        {/* Principais Setores */}
        <motion.section 
          id="setores" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-[var(--neutral-gray-50)] py-16"
        >
          <div className="container px-4">
            <h2 className="font-heading text-4xl font-bold text-[var(--primary-blue)]">Principais Setores</h2>
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-lg border border-black/10 bg-white p-6">
                <h3 className="font-heading text-2xl font-bold">Logística e E-commerce</h3>
                <p className="mt-2 text-sm text-[var(--neutral-gray-600)]">
                  Principal motor da economia, Cajamar é conhecida como a <span className="font-semibold">&quot;Faria Lima dos Galpões&quot;</span>, especialmente no distrito de Jordanésia. O setor é responsável pela <span className="font-semibold">maior parte dos empregos formais</span>, com destaque para transporte de carga e depósitos. A presença de <span className="font-semibold">gigantes como Amazon e Mercado Livre</span> impulsiona investimentos recordes e a geração contínua de vagas, solidificando a cidade como um <span className="font-semibold">centro logístico nacional</span>.
                </p>
              </div>
              <div className="rounded-lg border border-black/10 bg-white p-6">
                <h3 className="font-heading text-2xl font-bold">Indústria da Transformação</h3>
                <p className="mt-2 text-sm text-[var(--neutral-gray-600)]">
                  A indústria contribui significativamente para a <span className="font-semibold">diversificação econômica</span>. O município abriga <span className="font-semibold">indústrias de atuação global e nacional</span> em ramos como cosméticos (Natura), química (Promax Bardahl, Sayerlack), eletroeletrônicos (TCL Semp), plásticos (Georg Fischer), metalurgia e alimentos, gerando <span className="font-semibold">empregos qualificados</span> e <span className="font-semibold">fortalecendo a cadeia produtiva local</span>.
                </p>
              </div>
              <div className="rounded-lg border border-black/10 bg-white p-6">
                <h3 className="font-heading text-2xl font-bold">Comércio e Serviços</h3>
                <p className="mt-2 text-sm text-[var(--neutral-gray-600)]">
                  Com <span className="font-semibold">21% dos empregos formais</span>, o setor de comércio e serviços é expressivo e diversificado. Engloba desde <span className="font-semibold">grandes redes varejistas</span> de móveis (Marabraz) e supermercados até uma vasta gama de serviços como manutenção, saúde, alimentação e atividades administrativas. A cidade demonstra um <span className="font-semibold">alto potencial de consumo</span>, alimentando o <span className="font-semibold">crescimento contínuo</span> deste setor.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Seção Institucional com Accordion */}
        <motion.section 
          id="institucional" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-[var(--neutral-gray-50)] py-16"
        >
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
                className="font-heading text-3xl sm:text-4xl font-bold text-[var(--primary-blue)] text-center mb-8"
              >
                Nossa Missão
              </motion.h2>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="bg-white rounded-lg border border-black/10 overflow-hidden"
              >
                <AccordionInstitucional />
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Oportunidades */}
        <section id="oportunidades" className="container px-4 py-16">
          <h2 className="font-heading text-4xl font-bold text-[var(--primary-blue)]">Oportunidades</h2>
          <p className="mt-2 text-[var(--neutral-gray-600)]">Três linhas principais para diferentes necessidades.</p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t: "Industrial", d: "Galpões premium para operações logísticas/industriais." },
              { t: "Modular", d: "Espaços flexíveis com rápida implantação." },
              { t: "Greenfield", d: "Áreas para projetos sob medida (BTs)." },
            ].map((op, i) => (
              <div key={i} className="rounded-lg border border-black/10 bg-white overflow-hidden flex flex-col">
                <div className="relative flex-1 min-h-[280px] sm:min-h-[360px]">
                  <Image
                    src={i === 0 ? "/Prologis-Cajamar-III-aerials.jpg" : i === 1 ? "/IMG-20251017-WA0045.jpg" : "/IMG-20251017-WA0043.jpg"}
                    alt={`Oportunidade ${op.t}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={i === 0}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{op.t}</h3>
                  <p className="mt-1 text-sm text-[var(--neutral-gray-600)]">{op.d}</p>
                  <a
                    href="#contato"
                    className="mt-3 inline-block text-sm text-[var(--primary-blue)] hover:underline"
                    data-analytics-event="oportunidade_cta_click"
                  >
                    Falar com especialista →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Final */}
        <section id="contato" className="container px-4 py-16">
          <h2 className="font-heading text-3xl font-bold">Vamos conversar</h2>
          <p className="mt-2 text-[var(--neutral-gray-600)]">Conte rapidamente sua necessidade e receba um atendimento consultivo.</p>
          <div className="mt-6 flex flex-wrap gap-3">

            <motion.a
              href={`https://wa.me/5511999444634?text=${encodeURIComponent("Olá! Sou proprietário de área/galpão em Cajamar e gostaria de cadastrar minha propriedade na plataforma Vem Pra Cajamar.")}`}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="whatsapp_click"
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 10px 25px rgba(0, 128, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-md bg-[var(--primary-blue)] text-white px-4 py-2 font-medium hover:bg-[var(--primary-blue-light)] transition-colors duration-200"
            >
              Cadastre sua área
            </motion.a>
            <motion.a
              href={`https://wa.me/5511999444634?text=${encodeURIComponent("Olá! Gostaria de falar com a equipe do Vem Pra Cajamar para esclarecer algumas dúvidas e conhecer melhor os serviços.")}`}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="whatsapp_click"
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-md bg-white text-black px-4 py-2 font-medium hover:bg-[var(--neutral-gray-100)] border border-black/10 transition-colors duration-200"
            >
              Falar com a Equipe
            </motion.a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-white">
        <div className="container px-4 py-8 text-sm text-[var(--neutral-gray-600)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Vem Pra Cajamar</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">Política de Privacidade</a>
            <a href="#" className="hover:underline">Termos de Uso</a>
            <a href="mailto:contato@vempracajamar.com.br" className="hover:underline">contato@vempracajamar.com.br</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
