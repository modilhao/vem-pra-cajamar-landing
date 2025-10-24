# Análise de Design System & Plano de Implementação
## Vem Pra Cajamar - Baseado em Prologis.com.br

---

## 1. ANÁLISE DO SITE DE REFERÊNCIA (Prologis.com.br)

### 1.1 Sistema de Design Visual

#### **Paleta de Cores**
- **Primária**: Azul escuro corporativo (navy/dark blue) - transmite confiança e profissionalismo
- **Secundária**: Branco e tons de cinza claro para backgrounds
- **Acentos**: Laranja/coral para CTAs e elementos de destaque
- **Neutros**: Escala de cinzas para textos e elementos secundários
- **Contraste**: Alto contraste entre texto e background para legibilidade

#### **Tipografia**
- **Hierarquia clara**: Headlines grandes e impactantes
- **Família**: Sans-serif moderna e clean (provavelmente Helvetica/Arial ou similar)
- **Pesos**: 
  - Bold/Heavy para títulos principais
  - Regular para corpo de texto
  - Light para subtítulos e informações secundárias
- **Tamanhos**:
  - H1: ~48-64px (hero)
  - H2: ~36-48px (seções principais)
  - H3: ~24-32px (subsections)
  - Body: ~16-18px
  - Small: ~14px

#### **Espaçamento & Grid**
- **Sistema de Grid**: 12 colunas responsivo
- **Containers**: Max-width ~1440px com padding lateral
- **Espaçamento vertical**: Sistema consistente (provavelmente 8px base)
  - Seções: 80-120px entre seções principais
  - Elementos: 24-48px entre elementos relacionados
  - Componentes: 16-24px internos
- **Whitespace**: Uso generoso de espaço em branco para respiração visual

#### **Bordas & Sombras**
- **Border-radius**: Mínimo ou nenhum (design mais corporativo e sério)
- **Sombras**: Sutis, usadas principalmente em cards e elementos flutuantes
- **Elevação**: Sistema de camadas discreto

---

### 1.2 Componentes Principais

#### **A. Hero Section**
**Características observadas:**
- Vídeo em background (autoplay, muted, loop)
- Overlay escuro sutil para legibilidade do texto
- Headline quebrada em 2 linhas com impacto visual
- Subheadline descritiva
- Controle de play/pause para o vídeo
- Altura: ~80-90vh (viewport height)
- Texto centralizado ou alinhado à esquerda
- CTAs primários visíveis

**Elementos técnicos:**
- Fallback para imagem caso vídeo não carregue
- Otimização de vídeo (compressão, formato MP4)
- Responsividade: vídeo adaptável ou imagem no mobile

#### **B. Navegação**
**Header:**
- Fixo no topo (sticky)
- Background branco/transparente com blur
- Logo à esquerda
- Menu horizontal com dropdowns
- Menu secundário (Carreiras, Contato)
- Seletor de idioma
- Ícone de busca
- Altura: ~80-100px

**Estrutura do menu:**
- Mega menu com submenus organizados
- Hover states claros
- Transições suaves
- Mobile: hamburger menu

#### **C. Cards de Estatísticas/KPIs**
**Layout:**
- Grid de 4 colunas (desktop) / 2 colunas (tablet) / 1 coluna (mobile)
- Ícone ou imagem pequena no topo
- Número grande e destacado
- Descrição curta abaixo
- Alinhamento centralizado
- Background sutil ou transparente

**Tipografia:**
- Número: 48-64px, bold
- Descrição: 14-16px, regular

#### **D. Seções de Conteúdo**
**Padrão observado:**
- Alternância de layouts (texto à esquerda/direita, imagem oposta)
- Títulos de seção grandes e claros
- Parágrafos concisos (2-3 linhas)
- CTAs contextuais
- Imagens de alta qualidade (fotografia profissional)
- Proporção de imagens: 16:9 ou 4:3

#### **E. Busca/Filtros (Propriedades)**
**Componentes:**
- Campo de busca com autocomplete
- Filtros dropdown (tipo, tamanho, localização)
- Mapa interativo (Google Maps)
- Cards de resultados com:
  - Imagem principal
  - Título da propriedade
  - Localização
  - Área disponível
  - CTA "Veja Mais"

#### **F. Footer**
**Estrutura:**
- Background escuro
- Logo em branco
- Links organizados em colunas
- Informações legais
- Redes sociais
- Copyright
- Altura: ~200-300px

---

### 1.3 Padrões de Interação

#### **Animações**
- **Scroll**: Fade-in e slide-up ao entrar no viewport
- **Hover**: Transições suaves (0.3s ease)
- **CTAs**: Scale ou color change no hover
- **Navegação**: Slide-down para dropdowns
- **Performance**: Animações otimizadas (transform/opacity)

#### **Microinterações**
- Botões com feedback visual imediato
- Links com underline animado
- Cards com elevação no hover
- Formulários com validação inline

#### **Responsividade**
- **Breakpoints observados:**
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
  - Large Desktop: > 1440px

---

### 1.4 Qualidade de Conteúdo

#### **Imagens**
- Alta resolução (retina-ready)
- Fotografia profissional
- Imagens aéreas de galpões/propriedades
- Formato: WebP com fallback JPG
- Lazy loading implementado

#### **Vídeos**
- Qualidade cinematográfica
- Compressão otimizada (3-5MB)
- Sem áudio (muted)
- Duração: 15-30 segundos em loop

#### **Copy/Texto**
- Tom institucional premium
- Frases curtas e diretas
- Foco em benefícios e dados
- Uso de números e estatísticas
- Verbos de ação nos CTAs

---

## 2. ADAPTAÇÃO PARA VEM PRA CAJAMAR

### 2.1 Mapeamento de Componentes

| Componente Prologis | Adaptação Vem Pra Cajamar | Prioridade |
|---------------------|----------------------------|------------|
| Hero com vídeo | Hero com vídeo aéreo de Cajamar | Alta |
| Menu de navegação | Menu simplificado (âncoras) | Alta |
| Cards de KPIs globais | "Cajamar em Números" (4 KPIs) | Alta |
| Seção "Sobre" | "Por que Cajamar?" (5 benefícios) | Alta |
| Busca de propriedades | "Oportunidades" (3 cards ilustrativos) | Média |
| Mapa interativo | Placeholder "Mapa em breve" | Baixa (v2) |
| Footer institucional | Footer com políticas + contato | Alta |
| Formulários | Forms split (investidor/proprietário) | Alta |

---

### 2.2 Sistema de Design Adaptado

#### **Paleta de Cores - Vem Pra Cajamar**

```css
/* Cores Primárias */
--primary-blue: #003366;        /* Azul institucional escuro */
--primary-blue-light: #0055AA;  /* Azul médio para hover */
--primary-green: #2D5016;       /* Verde sustentabilidade */

/* Cores Secundárias */
--secondary-orange: #FF6B35;    /* Laranja energia/ação */
--secondary-gold: #D4AF37;      /* Dourado premium */

/* Neutros */
--neutral-white: #FFFFFF;
--neutral-gray-50: #F8F9FA;
--neutral-gray-100: #E9ECEF;
--neutral-gray-300: #DEE2E6;
--neutral-gray-600: #6C757D;
--neutral-gray-900: #212529;

/* Feedback */
--success: #28A745;
--warning: #FFC107;
--error: #DC3545;
```

#### **Tipografia**

```css
/* Família de Fontes */
--font-primary: 'Inter', 'Helvetica Neue', Arial, sans-serif;
--font-secondary: 'Poppins', sans-serif; /* Para headlines */

/* Tamanhos */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
--text-5xl: 3rem;      /* 48px */
--text-6xl: 3.75rem;   /* 60px */

/* Pesos */
--font-light: 300;
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

#### **Espaçamento**

```css
/* Sistema de 8px */
--space-1: 0.5rem;   /* 8px */
--space-2: 1rem;     /* 16px */
--space-3: 1.5rem;   /* 24px */
--space-4: 2rem;     /* 32px */
--space-5: 2.5rem;   /* 40px */
--space-6: 3rem;     /* 48px */
--space-8: 4rem;     /* 64px */
--space-10: 5rem;    /* 80px */
--space-12: 6rem;    /* 96px */
--space-16: 8rem;    /* 128px */

/* Containers */
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1440px;
```

#### **Sombras & Elevação**

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

#### **Border Radius**

```css
--radius-sm: 0.25rem;  /* 4px */
--radius-md: 0.5rem;   /* 8px */
--radius-lg: 0.75rem;  /* 12px */
--radius-xl: 1rem;     /* 16px */
--radius-full: 9999px; /* Circular */
```

---

### 2.3 Estrutura de Componentes

#### **1. Hero Section**

```
HERO
├── Video Background (vídeo aéreo Cajamar)
│   ├── Overlay (gradient escuro 40% opacity)
│   └── Controles (play/pause)
├── Content Container
│   ├── Headline (H1)
│   │   └── "Além Do Galpão" → "Cajamar: Onde o Futuro se Instala"
│   ├── Subheadline (P)
│   │   └── Descrição institucional (2 linhas)
│   └── CTA Group
│       ├── CTA Primary: "Quero conhecer oportunidades"
│       └── CTA Secondary: "Tenho uma área"
└── Scroll Indicator (seta animada)
```

**Especificações técnicas:**
- Altura: 90vh (mobile: 70vh)
- Vídeo: MP4, max 5MB, 1920x1080, 15-20s loop
- Fallback: Imagem aérea de alta qualidade
- Texto: Branco com sombra sutil para legibilidade

---

#### **2. Navegação**

```
HEADER (Sticky)
├── Container
│   ├── Logo "Vem Pra Cajamar"
│   ├── Nav Menu (Desktop)
│   │   ├── Link: "Por que Cajamar?"
│   │   ├── Link: "Números"
│   │   ├── Link: "Oportunidades"
│   │   ├── Link: "Parcerias"
│   │   └── CTA Button: "Fale Conosco"
│   └── Hamburger Menu (Mobile)
└── Secondary Nav (opcional)
    ├── Link: "Contato"
    └── WhatsApp Icon
```

**Especificações:**
- Background: Branco com sombra sutil
- Altura: 80px (desktop) / 64px (mobile)
- Transição: Fade-in ao scroll
- Z-index: 1000

---

#### **3. Seção "Por que Cajamar?"**

```
SECTION: POR QUE CAJAMAR
├── Container
│   ├── Section Header
│   │   ├── Eyebrow: "Localização Estratégica"
│   │   ├── Title (H2): "Por que Cajamar?"
│   │   └── Description (P)
│   └── Benefits Grid (5 cards)
│       ├── Card 1: Localização
│       │   ├── Icon
│       │   ├── Title
│       │   └── Description
│       ├── Card 2: Infraestrutura
│       ├── Card 3: Apoio Institucional
│       ├── Card 4: Sustentabilidade
│       └── Card 5: Estoque Estratégico
```

**Layout:**
- Desktop: 3 cards top row + 2 cards bottom row (centered)
- Tablet: 2 colunas
- Mobile: 1 coluna
- Card padding: 32px
- Card background: Branco com sombra sutil

---

#### **4. Cajamar em Números**

```
SECTION: NÚMEROS
├── Container
│   ├── Section Header
│   │   ├── Title (H2): "Cajamar em Números"
│   │   └── Subtitle (opcional)
│   └── Stats Grid (4 KPIs)
│       ├── Stat Card 1
│       │   ├── Icon (opcional)
│       │   ├── Number (Large, animated counter)
│       │   └── Label
│       ├── Stat Card 2: PIB per capita
│       ├── Stat Card 3: Crescimento 5 anos
│       ├── Stat Card 4: População
│       └── Stat Card 5: Ranking regional
```

**Especificações:**
- Background: Azul escuro (--primary-blue)
- Texto: Branco
- Números: 64px, bold, com animação de contagem
- Grid: 4 colunas (desktop) / 2 colunas (tablet) / 1 coluna (mobile)
- Padding vertical: 96px

---

#### **5. Oportunidades**

```
SECTION: OPORTUNIDADES
├── Container
│   ├── Section Header
│   │   ├── Title (H2): "Oportunidades"
│   │   └── Description
│   ├── Opportunities Grid (3 cards)
│   │   ├── Card: Industrial
│   │   │   ├── Image (16:9)
│   │   │   ├── Badge: "Industrial"
│   │   │   ├── Title
│   │   │   ├── Description
│   │   │   ├── Specs (área, zoneamento)
│   │   │   └── CTA: "Saiba mais"
│   │   ├── Card: Modular
│   │   └── Card: Greenfield
│   └── Map Placeholder
│       ├── Icon: Map
│       ├── Text: "Mapa interativo em breve"
│       └── CTA: "Cadastre sua área"
```

**Layout:**
- Cards: 3 colunas (desktop) / 1 coluna (mobile)
- Imagens: Ilustrativas ou renders
- Hover: Elevação + scale sutil

---

#### **6. Parcerias**

```
SECTION: PARCERIAS
├── Container
│   ├── Section Header
│   │   └── Title (H2): "Parcerias Institucionais"
│   └── Partners Grid
│       ├── Logo: Prefeitura de Cajamar
│       ├── Logo: Secretaria de Desenvolvimento
│       └── Placeholder: Parceiros privados
```

**Especificações:**
- Logos em grayscale, coloridos no hover
- Grid flexível (auto-fit)
- Background: Cinza claro

---

#### **7. CTA Final**

```
SECTION: CTA FINAL
├── Background Image (parallax)
├── Overlay (gradient)
└── Container
    ├── Title (H2): "Pronto para crescer em Cajamar?"
    ├── Description
    └── CTA Group (3 botões)
        ├── Button 1: "Quero conhecer oportunidades" → Form Modal
        ├── Button 2: "Tenho uma área" → Form Modal
        └── Button 3: "Fale no WhatsApp" → WhatsApp link
```

**Especificações:**
- Altura: 60vh
- Parallax effect no background
- Botões grandes e espaçados
- Texto centralizado

---

#### **8. Footer**

```
FOOTER
├── Container
│   ├── Footer Top
│   │   ├── Logo + Tagline
│   │   ├── Nav Links
│   │   │   ├── Por que Cajamar?
│   │   │   ├── Oportunidades
│   │   │   └── Contato
│   │   └── Social Links
│   │       ├── LinkedIn
│   │       ├── Instagram (opcional)
│   │       └── WhatsApp
│   └── Footer Bottom
│       ├── Copyright
│       ├── Link: Política de Privacidade
│       ├── Link: Termos de Uso
│       └── Link: Acessibilidade
```

**Especificações:**
- Background: Azul escuro (--primary-blue)
- Texto: Branco/cinza claro
- Padding: 64px vertical

---

### 2.4 Formulários

#### **Modal de Formulário Split**

```
FORM MODAL
├── Overlay (backdrop blur)
└── Modal Container
    ├── Close Button
    ├── Header
    │   └── Title: "Como podemos ajudar?"
    ├── Type Selector (Tabs)
    │   ├── Tab: "Sou Investidor"
    │   └── Tab: "Tenho uma Área"
    └── Form Content (dinâmico)
        ├── FORM INVESTIDOR
        │   ├── Input: Nome
        │   ├── Input: Empresa
        │   ├── Input: Cargo
        │   ├── Select: Tipo de necessidade
        │   ├── Input: Área estimada (m²)
        │   ├── Select: Prazo
        │   ├── Input: E-mail
        │   ├── Input: Telefone
        │   ├── Textarea: Mensagem (opcional)
        │   ├── Checkbox: Aceite LGPD
        │   └── Button: "Enviar"
        └── FORM PROPRIETÁRIO
            ├── Input: Nome
            ├── Input: Endereço/Localização
            ├── Input: Metragem (m²)
            ├── Select: Zoneamento (se souber)
            ├── Select: Documentação
            ├── Input: E-mail
            ├── Input: Telefone
            ├── Textarea: Observações
            ├── Checkbox: Aceite LGPD
            └── Button: "Enviar"
```

**Especificações técnicas:**
- Validação inline (real-time)
- Máscaras: telefone, área (números)
- Integração: HubSpot ou Brevo
- Notificação: E-mail + WhatsApp interno
- Loading state no submit
- Success/Error feedback

---

## 3. PLANO DE IMPLEMENTAÇÃO

### 3.1 Stack Tecnológica

#### **Opção 1: Next.js (Recomendado)**

**Justificativa:**
- SEO otimizado (SSR/SSG)
- Performance superior
- Image optimization nativa
- Fácil deploy na Vercel
- Componentização React
- TypeScript support

**Stack completa:**
```
Frontend:
- Next.js 14+ (App Router)
- React 18+
- TypeScript
- Tailwind CSS (sistema de design)
- Framer Motion (animações)
- React Hook Form (formulários)
- Zod (validação)

Integrações:
- HubSpot Forms API ou Brevo
- Google Analytics 4
- Google Maps API (v2)
- Meta Pixel (opcional)
- LinkedIn Insight Tag

Deploy:
- Vercel (CI/CD automático)
- GitHub (versionamento)

Assets:
- Cloudinary ou Vercel Image Optimization
- Vídeos: Vimeo ou self-hosted otimizado
```

#### **Opção 2: HTML/CSS/JS Puro (Alternativa)**

**Justificativa:**
- Simplicidade máxima
- Sem build process
- Fácil manutenção para não-devs
- Performance excelente

**Stack:**
```
- HTML5 semântico
- CSS3 (Custom Properties)
- Vanilla JavaScript (ES6+)
- Formulários: HubSpot embed
- Deploy: Vercel ou Netlify
```

---

### 3.2 Estrutura de Arquivos (Next.js)

```
vem-pra-cajamar/
├── public/
│   ├── videos/
│   │   ├── hero-cajamar.mp4
│   │   └── hero-cajamar-fallback.jpg
│   ├── images/
│   │   ├── logo.svg
│   │   ├── opportunities/
│   │   ├── partners/
│   │   └── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── metadata.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── WhyCajamar.tsx
│   │   │   ├── Stats.tsx
│   │   │   ├── Opportunities.tsx
│   │   │   ├── Partnerships.tsx
│   │   │   └── FinalCTA.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Select.tsx
│   │   └── forms/
│   │       ├── FormModal.tsx
│   │       ├── InvestorForm.tsx
│   │       └── OwnerForm.tsx
│   ├── lib/
│   │   ├── analytics.ts
│   │   ├── hubspot.ts
│   │   └── utils.ts
│   ├── styles/
│   │   └── design-tokens.css
│   └── types/
│       └── index.ts
├── .env.local
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

### 3.3 Roadmap de Desenvolvimento

#### **Fase 1: Setup & Fundação (Dias 1-2)**

**Tarefas:**
- [ ] Criar repositório GitHub
- [ ] Setup Next.js + TypeScript + Tailwind
- [ ] Configurar design tokens (cores, tipografia, espaçamento)
- [ ] Criar componentes base (Button, Card, Input)
- [ ] Setup ESLint + Prettier
- [ ] Configurar Vercel para deploy

**Entregável:** Projeto base funcional com design system

---

#### **Fase 2: Componentes de Layout (Dias 3-4)**

**Tarefas:**
- [ ] Desenvolver Header/Navigation
  - [ ] Desktop menu
  - [ ] Mobile hamburger menu
  - [ ] Sticky behavior
- [ ] Desenvolver Footer
  - [ ] Links institucionais
  - [ ] Social links
  - [ ] Copyright
- [ ] Criar estrutura de página (layout.tsx)
- [ ] Implementar scroll suave entre seções

**Entregável:** Layout completo e responsivo

---

#### **Fase 3: Hero Section (Dia 5)**

**Tarefas:**
- [ ] Implementar vídeo background
  - [ ] Autoplay, muted, loop
  - [ ] Controles play/pause
  - [ ] Fallback para imagem
- [ ] Criar overlay e conteúdo
- [ ] Adicionar CTAs primários
- [ ] Implementar scroll indicator
- [ ] Otimizar performance do vídeo
- [ ] Testar responsividade

**Entregável:** Hero impactante e funcional

---

#### **Fase 4: Seções de Conteúdo (Dias 6-7)**

**Tarefas:**
- [ ] Seção "Por que Cajamar?"
  - [ ] Grid de 5 cards de benefícios
  - [ ] Ícones/ilustrações
  - [ ] Animações de entrada
- [ ] Seção "Cajamar em Números"
  - [ ] Grid de 4 KPIs
  - [ ] Animação de contagem de números
  - [ ] Background diferenciado
- [ ] Seção "Oportunidades"
  - [ ] 3 cards de oportunidades
  - [ ] Imagens ilustrativas
  - [ ] Placeholder de mapa
- [ ] Seção "Parcerias"
  - [ ] Grid de logos
  - [ ] Efeito hover

**Entregável:** Todas as seções de conteúdo funcionais

---

#### **Fase 5: Formulários & CTAs (Dias 8-9)**

**Tarefas:**
- [ ] Criar modal de formulário
  - [ ] Sistema de tabs (Investidor/Proprietário)
  - [ ] Formulário de investidor (7 campos)
  - [ ] Formulário de proprietário (8 campos)
- [ ] Implementar validação
  - [ ] React Hook Form + Zod
  - [ ] Validação inline
  - [ ] Máscaras de input
- [ ] Integrar com HubSpot/Brevo
  - [ ] API de envio
  - [ ] Notificações por e-mail
  - [ ] Webhook para WhatsApp (opcional)
- [ ] Criar CTA Final section
- [ ] Implementar links de WhatsApp

**Entregável:** Sistema de formulários completo e funcional

---

#### **Fase 6: Analytics & SEO (Dia 10)**

**Tarefas:**
- [ ] Configurar Google Analytics 4
  - [ ] Eventos: page_view, hero_cta_click, form_view, form_submit, whatsapp_click
  - [ ] Scroll depth tracking
  - [ ] Video play tracking
- [ ] Implementar Meta Pixel (opcional)
- [ ] Implementar LinkedIn Insight Tag
- [ ] SEO On-page
  - [ ] Meta tags (title, description)
  - [ ] Open Graph tags
  - [ ] Schema.org markup (Organization)
  - [ ] Sitemap.xml
  - [ ] Robots.txt
- [ ] Otimizar imagens (WebP, lazy loading)
- [ ] Otimizar fontes (font-display: swap)

**Entregável:** Tracking completo e SEO otimizado

---

#### **Fase 7: Animações & Polish (Dia 11)**

**Tarefas:**
- [ ] Implementar animações de scroll
  - [ ] Fade-in ao entrar no viewport
  - [ ] Slide-up para cards
  - [ ] Parallax no CTA final
- [ ] Adicionar microinterações
  - [ ] Hover states
  - [ ] Loading states
  - [ ] Success/error feedback
- [ ] Otimizar transições
- [ ] Adicionar skeleton loaders (se necessário)
- [ ] Implementar smooth scroll

**Entregável:** Experiência visual polida

---

#### **Fase 8: Testes & Otimização (Dias 12-13)**

**Tarefas:**
- [ ] Testes cross-browser
  - [ ] Chrome, Firefox, Safari, Edge
- [ ] Testes cross-device
  - [ ] iPhone, Android, iPad, Desktop
- [ ] Testes de performance
  - [ ] Lighthouse (LCP < 2.5s, CLS < 0.1)
  - [ ] PageSpeed Insights
  - [ ] WebPageTest
- [ ] Testes de acessibilidade
  - [ ] WCAG AA compliance
  - [ ] Screen reader testing
  - [ ] Keyboard navigation
- [ ] Testes de formulários
  - [ ] Validação
  - [ ] Envio
  - [ ] Notificações
- [ ] Correção de bugs
- [ ] Otimizações finais

**Entregável:** Site testado e otimizado

---

#### **Fase 9: Conteúdo & Assets (Dia 14)**

**Tarefas:**
- [ ] Curadoria/gravação de vídeo aéreo
  - [ ] Filmagem ou licenciamento
  - [ ] Edição e compressão
  - [ ] Fallback image
- [ ] Seleção de imagens
  - [ ] Oportunidades (3 imagens)
  - [ ] Backgrounds
  - [ ] Ícones
- [ ] Revisão de copy
  - [ ] Headlines
  - [ ] Descrições
  - [ ] CTAs
  - [ ] Textos legais
- [ ] Logos de parceiros
- [ ] Definição de KPIs reais

**Entregável:** Conteúdo final aprovado

---

#### **Fase 10: Go-Live (Dia 15)**

**Tarefas:**
- [ ] Configurar domínio (vempracajamar.com.br)
- [ ] Apontar DNS para Vercel
- [ ] Configurar SSL
- [ ] Deploy de produção
- [ ] Verificar todas as integrações
- [ ] Testar formulários em produção
- [ ] Verificar analytics em produção
- [ ] Criar kit executivo (PDF)
- [ ] Walkthrough com parceiro-chave
- [ ] Documentação de operação

**Entregável:** Site no ar e operacional

---

### 3.4 Checklist de Qualidade

#### **Performance**
- [ ] LCP ≤ 2.5s (desktop)
- [ ] FID ≤ 100ms
- [ ] CLS ≤ 0.1
- [ ] Lighthouse Score ≥ 90
- [ ] Imagens otimizadas (WebP)
- [ ] Vídeo comprimido (≤ 5MB)
- [ ] Lazy loading implementado
- [ ] Code splitting (se Next.js)

#### **SEO**
- [ ] Title tag otimizado
- [ ] Meta description
- [ ] OG tags completos
- [ ] Schema markup
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] URLs semânticas
- [ ] H1/H2/H3 hierárquicos

#### **Acessibilidade**
- [ ] Contraste adequado (WCAG AA)
- [ ] Alt text em imagens
- [ ] Labels em formulários
- [ ] Navegação por teclado
- [ ] Focus states visíveis
- [ ] ARIA labels onde necessário
- [ ] Teste com screen reader

#### **Responsividade**
- [ ] Mobile (320px - 767px)
- [ ] Tablet (768px - 1023px)
- [ ] Desktop (1024px+)
- [ ] Touch targets ≥ 44px
- [ ] Texto legível sem zoom
- [ ] Imagens adaptativas

#### **Funcionalidade**
- [ ] Todos os links funcionam
- [ ] CTAs direcionam corretamente
- [ ] Formulários validam
- [ ] Formulários enviam
- [ ] Notificações chegam
- [ ] WhatsApp abre corretamente
- [ ] Vídeo carrega e reproduz
- [ ] Analytics captura eventos

---

## 4. CONTEÚDO SUGERIDO

### 4.1 Copy Principal

#### **Hero**
```
Headline: "Cajamar: Onde o Futuro se Instala"
Subheadline: "Localização estratégica, infraestrutura de classe mundial e apoio institucional para seu próximo investimento industrial ou logístico."

CTA 1: "Conhecer Oportunidades"
CTA 2: "Cadastrar Minha Área"
```

#### **Por que Cajamar?**
```
Eyebrow: "Localização Estratégica"
Title: "Por que Cajamar?"
Description: "A combinação perfeita de localização, infraestrutura e apoio institucional para impulsionar seu negócio."

Card 1 - Localização:
Title: "Acesso Privilegiado"
Description: "A 30km de São Paulo, com acesso direto às rodovias Anhanguera e Bandeirantes. Conexão rápida com aeroportos e portos."

Card 2 - Infraestrutura:
Title: "Infraestrutura Completa"
Description: "Energia, água, telecomunicações e logística de primeira linha. Pronto para operação imediata."

Card 3 - Apoio Institucional:
Title: "Parceria Público-Privada"
Description: "Suporte da Prefeitura e Secretaria de Desenvolvimento para agilizar processos e garantir segurança jurídica."

Card 4 - Sustentabilidade:
Title: "Compromisso Ambiental"
Description: "Áreas com certificações ambientais e compromisso com práticas sustentáveis de desenvolvimento."

Card 5 - Estoque Estratégico:
Title: "Oportunidades Diversas"
Description: "De galpões prontos a terrenos greenfield. Soluções para diferentes necessidades e prazos."
```

#### **Cajamar em Números**
```
Title: "Cajamar em Números"

KPI 1: "R$ 85.000"
Label: "PIB per capita (acima da média estadual)"

KPI 2: "+15%"
Label: "Crescimento econômico nos últimos 5 anos"

KPI 3: "100 mil"
Label: "Habitantes (população economicamente ativa)"

KPI 4: "Top 10"
Label: "Ranking regional para investimentos industriais"
```

#### **Oportunidades**
```
Title: "Oportunidades Disponíveis"
Description: "Conheça algumas das oportunidades que estamos prospectando em Cajamar."

Card 1 - Industrial:
Title: "Galpão Industrial Classe A"
Description: "Galpão moderno com 15.000m², pé-direito 12m, docas niveladas e sistema de sprinklers."
Specs: "15.000m² | Zoneamento Industrial | Disponível em 60 dias"

Card 2 - Modular:
Title: "Condomínio Logístico Modular"
Description: "Módulos de 2.500m² a 10.000m², flexíveis e prontos para operação."
Specs: "2.500m² - 10.000m² | Condomínio Fechado | Disponível imediatamente"

Card 3 - Greenfield:
Title: "Terreno Greenfield"
Description: "Área de 50.000m² para desenvolvimento customizado (Built-to-Suit)."
Specs: "50.000m² | Zoneamento Misto | Projeto sob medida"

Placeholder: "Mapa interativo com inventário completo em breve"
CTA: "Cadastre sua área para aparecer aqui"
```

#### **Parcerias**
```
Title: "Parcerias Institucionais"
Description: "Trabalhamos em conjunto com instituições públicas e privadas para garantir transparência e agilidade."

- Prefeitura de Cajamar
- Secretaria de Desenvolvimento Econômico e Empresarial
- [Parceiros privados a definir]
```

#### **CTA Final**
```
Title: "Pronto para Crescer em Cajamar?"
Description: "Seja você um investidor buscando a localização perfeita ou um proprietário querendo valorizar sua área, estamos aqui para conectar oportunidades."

CTA 1: "Quero Conhecer Oportunidades"
CTA 2: "Tenho uma Área para Cadastrar"
CTA 3: "Falar no WhatsApp"
```

---

### 4.2 Mensagens de WhatsApp

#### **Investidor:**
```
Olá! Sou [NOME] da empresa [EMPRESA]. 
Estou buscando [alugar/comprar/BTS] uma área em Cajamar de aproximadamente [X]m² para operação [segmento]. 
Prazo: [X meses]. 
Podemos agendar uma conversa?
```

#### **Proprietário:**
```
Olá! Tenho uma área em Cajamar que gostaria de cadastrar na plataforma Vem Pra Cajamar. 
Localização: [endereço aproximado]
Metragem: [X]m²
Podemos conversar sobre os próximos passos?
```

---

## 5. MÉTRICAS DE SUCESSO

### 5.1 KPIs Técnicos (Semana 1)
- [ ] Lighthouse Performance Score ≥ 90
- [ ] LCP ≤ 2.5s
- [ ] CLS ≤ 0.1
- [ ] Acessibilidade Score ≥ 90
- [ ] 0 erros de console
- [ ] 100% de links funcionais

### 5.2 KPIs de Negócio (30 dias)
- [ ] 1 apresentação validada com parceiro-chave
- [ ] 5 áreas em prospecção cadastradas
- [ ] Taxa de conversão de visitante → lead ≥ 3%
- [ ] Tempo médio na página ≥ 2 minutos
- [ ] Taxa de rejeição ≤ 50%

### 5.3 KPIs de Negócio (60 dias)
- [ ] 30 leads qualificados
- [ ] Taxa de resposta ≥ 40%
- [ ] Split de leads: 60% investidores / 40% proprietários
- [ ] Tempo até contato humano ≤ 24h

### 5.4 KPIs de Negócio (90 dias)
- [ ] 3 menções/apoios institucionais
- [ ] 2 depoimentos de players
- [ ] 1 negócio fechado ou em negociação avançada

---

## 6. PRÓXIMOS PASSOS IMEDIATOS

### Antes de Começar a Codificar:

1. **Aprovação do Plano**
   - [ ] Revisar este documento com stakeholders
   - [ ] Validar estrutura de conteúdo
   - [ ] Confirmar integrações (HubSpot vs Brevo)
   - [ ] Definir número de WhatsApp oficial

2. **Preparação de Assets**
   - [ ] Contratar/agendar filmagem aérea OU
   - [ ] Licenciar vídeo stock de Cajamar
   - [ ] Coletar logos de parceiros
   - [ ] Definir KPIs reais de Cajamar

3. **Setup de Ferramentas**
   - [ ] Criar conta HubSpot/Brevo
   - [ ] Configurar Google Analytics 4
   - [ ] Criar conta Vercel
   - [ ] Registrar domínio vempracajamar.com.br

4. **Definições Finais**
   - [ ] Confirmar paleta de cores
   - [ ] Aprovar copy principal
   - [ ] Definir campos obrigatórios dos formulários
   - [ ] Estabelecer fluxo de qualificação de leads

---

## 7. RISCOS E MITIGAÇÕES

| Risco | Impacto | Probabilidade | Mitigação |
|-------|---------|---------------|-----------|
| Vídeo aéreo não disponível a tempo | Alto | Média | Usar imagem estática de alta qualidade como fallback permanente |
| Falta de inventário inicial | Médio | Alta | Usar cards ilustrativos + CTA "Cadastre sua área" |
| Integração HubSpot complexa | Médio | Baixa | Usar formulário embed do HubSpot (mais simples) |
| Performance do vídeo no mobile | Médio | Média | Servir imagem estática no mobile, vídeo só no desktop |
| Expectativa de portal completo | Alto | Média | Comunicar claramente que é MVP institucional, v2 terá catálogo |
| Dados de KPIs desatualizados | Baixo | Baixa | Usar fontes oficiais (IBGE, Prefeitura) e atualizar anualmente |

---

## 8. CONCLUSÃO

Este plano de implementação está alinhado com:
- ✅ PRD "Vem Pra Cajamar"
- ✅ Referência de design da Prologis
- ✅ Melhores práticas de desenvolvimento web
- ✅ Objetivos de negócio (OKRs)
- ✅ Requisitos técnicos e não-funcionais

**Próximo passo:** Aprovação deste documento e início da Fase 1 (Setup & Fundação).

**Estimativa total:** 15 dias úteis para MVP v1 completo e no ar.

**Equipe necessária:**
- 1 desenvolvedor full-stack (Next.js/React)
- 1 designer (assets e revisão visual) - opcional se usar referências
- 1 copywriter (revisão de textos) - opcional
- 1 videomaker (vídeo aéreo) - pode ser terceirizado

---

**Documento criado em:** 2025
**Versão:** 1.0
**Status:** Aguardando aprovação
