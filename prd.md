
# PRD v2 — Vem Pra Cajamar (Plataforma Premium Multi-Segmento)

## 1) Visão & Propósito

**Visão:** Tornar Cajamar a vitrine nº 1 para atração de investimentos e moradores, posicionando a cidade como referência em desenvolvimento econômico e qualidade de vida no Estado de SP.

**Propósito da Plataforma:** Ser o **hub digital premium** que conecta oportunidades imobiliárias de alto padrão em Cajamar — tanto para **empresas** (industrial/logístico) quanto para **pessoas físicas** (residencial/loteamentos) — através de tecnologia, curadoria e atendimento diferenciado.

**Diferenciais:**
* Plataforma **dual-segment** (B2B + B2C) com experiências personalizadas
* **IA de matching** inteligente (cliente x imóvel)
* Curadoria premium e verificação rigorosa de propriedades
* Atendimento consultivo e personalizado
* Transparência e segurança institucional

## 2) Objetivos (OKRs)

### Segmento B2B (Industrial/Logístico)

* **O1 — Impressão executiva:** conseguir aprovação do parceiro-chave (secretário) e adesão inicial de proprietários (cadastro de áreas).
  * **KR1:** 1 apresentação validada + 5 áreas industriais em prospecção (30 dias).

* **O2 — Captação de demanda B2B:** gerar interesse real de investidores/empresas.
  * **KR2:** 20 leads qualificados B2B (60 dias) com taxa de resposta ≥ 40%.

### Segmento B2C (Residencial)

* **O3 — Captação de demanda B2C:** atrair compradores e locatários pessoa física.
  * **KR3:** 30 leads qualificados B2C (60 dias) com taxa de conversão ≥ 5%.

* **O4 — Inventário residencial:** construir portfólio de imóveis residenciais premium.
  * **KR4:** 10 propriedades residenciais cadastradas (terrenos, casas, apartamentos) em 45 dias.

### Geral

* **O5 — Autoridade/Branding:** posicionar "Vem Pra Cajamar" como **hub confiável e premium**.
  * **KR5:** 3 menções/apoios institucionais e 3 depoimentos de clientes (90 dias).

* **O6 — Tecnologia diferenciada:** implementar IA de matching para melhorar conversão.
  * **KR6:** Taxa de match ≥ 70% (cliente satisfeito com sugestões) em 90 dias.

## 3) Público-alvo (Personas)
// ... existing code ...

## 6) Conteúdo (estrutura)

1. **Hero:** headline forte + sub + vídeo/imagem aérea + 2 CTAs.
2. **Por que Cajamar?:** bullets de localização, infraestrutura, apoio institucional, sustentabilidade, estoque estratégico.
3. **Cajamar em Números:** 4 KPIs (PIB per capita; crescimento 5 anos; população; ranking regional).
4. **Oportunidades:** 3 cards ilustrativos (Industrial / Modular / Greenfield) + “mapa em breve”.
5. **Parcerias:** Prefeitura, Secretaria de Desenvolvimento Econômico e Empresarial, privados.
6. **CTA Final:** 3 botões (oportunidades, cadastrar área, WhatsApp).
7. **Rodapé:** institucional + políticas.

> **Tom:** institucional premium, direto, com emoção contida (confiança, visão de futuro, movimento).

## 7) Requisitos Funcionais

* RF1: Renderizar **hero** com vídeo MP4 (fallback imagem).
* RF2: **CTAs** funcionais:

  * e-mail pré-preenchido (mailto)
  * WhatsApp com mensagem padrão (wa.me)
  * formulário embutido (HubSpot/Brevo) com campo **tipo de lead**.
* RF3: **Form Split** (investidor/proprietário) com campos:

  * Investidor: empresa, cargo, tipo de necessidade (alugar/comprar/BTs), área estimada, prazo, contato.
  * Proprietário: endereço/geo aproximado, metragem, zoneamento (se souber), docs, contato.
* RF4: **Eventos Analytics** (GA4/Meta/LI): page_view, hero_cta_click, form_view, form_submit, whatsapp_click.
* RF5: **SEO On-page**: title, meta description, OG tags, H1/H2 semânticos, schema `Organization` básico.
* RF6: **Responsividade total** (≤360px a ≥1440px), acessibilidade AA.

## 8) Requisitos Não Funcionais

* RNF1: **Performance** LCP ≤ 2,5s (desktop), CLS ≤ 0,1.
* RNF2: **Disponibilidade** ≥ 99,9% (Vercel).
* RNF3: **Segurança**: sem libs desnecessárias; conteúdo estático; forms via provedor.
* RNF4: **Manutenibilidade**: single-file ou Next.js com componentes simples; tokens de cor/tipografia.

## 9) Métricas & Tracking Plan

* **Conversão total** (lead rate da LP).
* **Split de leads** (Investidor vs Proprietário).
* **Tempo até contato humano** (SLA interno).
* **Origem de tráfego** (orgânico, LinkedIn Ads, Google Ads, WhatsApp, referência).
* **Engajamento**: scroll depth em seções-chave; plays de vídeo.

## 10) Fluxo de Lead (operacional)

1. Usuário clica CTA → **Form (tipo)** → envia.
2. **Notificação**: e-mail + canal WhatsApp interno.
3. **Qualificação rápida** (script de 5 perguntas).
4. **Roteamento**:

   * Investidor → equipe oportunidades (apresentação, NDA se preciso).
   * Proprietário → equipe captação (check docs, geolocalização, zoneamento).
5. **Registro** em planilha/CRM (pipeline simples: Novo → Qualificando → Em Negociação → Concluído).

## 11) SEO & Distribuição

* Palavras-alvo: *terreno industrial Cajamar, galpão Cajamar, área logística SP, built-to-suit Cajamar*.
* Metadados completos + `sitemap.xml` (v2 se usar Next).
* **LinkedIn Ads** (funil topo/meio, cargos de Real Estate/Operações).
* **Google Ads** (exata/frase para termos-alvo).
* **Press kit** (logotipo, missão, release curto) para parceiros.

## 12) Riscos & Mitigações

* **R1: Falta de inventário inicial público.**
  Mitigar com **cards ilustrativos** + chamado “Cadastre sua área”.
* **R2: Expectativa de “portal imobiliário completo”.**
  Deixar claro que **LP é institucional** (MVP) e catálogo virá na **v2**.
* **R3: Conteúdo sensível (proprietários).**
  Formular **coleta mínima** e **discrição**; opção de contato direto.

## 13) Critérios de Aceite (v1)

* CA1: LP responsiva e estável nos principais navegadores/mobiles.
* CA2: CTAs funcionais + formulário enviando para a caixa correta.
* CA3: Vídeo/imagem do hero com **qualidade visual premium**.
* CA4: Eventos GA4 capturando cliques/submit/whatsapp.
* CA5: Core Web Vitals dentro das metas em desktop (e aceitável no mobile).
* CA6: Aprovação do parceiro-chave após walkthrough.

## 14) Arquitetura & Stack

* **Front**: HTML estático **ou** Next.js (ISR) → **Vercel**.
* **Form**: HubSpot/Brevo (embed) + notificação por e-mail/WhatsApp.
* **Analytics**: GA4 + LinkedIn Insight Tag + Meta Pixel (opcional).
* **Versionamento**: GitHub → deploy automático Vercel.

## 15) Entregáveis

* **E1 (v1/MVP):** LP premium (código entregue), assets de vídeo/imagem, metadados SEO, rastreamento GA4, formulários operacionais.
* **E2 (Kit Executivo):** uma versão **PDF** com screenshots (para o secretário apresentar).
* **E3 (Operação):** planilha/CRM simples com pipeline + script de qualificação.

## 16) Roadmap (alto nível)

* **Semana 1:** ajustes de copy/brand, gravação ou curadoria de **vídeo aéreo**, setup de formulários/GA4.
* **Semana 2:** implementação final + testes (cross-device) + revisão com parceiro-chave.
* **Semana 3:** go-live, configuração de campanhas (LI/Google Ads) e rotina de atendimento.
* **v2 (pós-validação):** catálogo básico (cards dinâmicos), mapa com marcadores reais, depoimentos, FAQ, landing de campanha.

## 17) Wireframe (texto rápido)

* **Nav** (brand + âncoras + CTA).
* **Hero** (vídeo/visual, H1, sub, 2 CTAs).
* **Seção “Por que Cajamar?”** (5 benefícios em cards).
* **KPIs** (4 números-chave).
* **Oportunidades** (3 cards + placeholder mapa).
* **Parcerias** (pills institucionais).
* **CTA Final** (3 botões).
* **Footer** (legal + contato).

## 18) Checklist de Go-Live

* [ ] Domínio **vempracajamar.com.br** apontado para Vercel.
* [ ] **OG image** definida (1200×630).
* [ ] Vídeo do hero comprimido (≤3–5 MB, sem áudio).
* [ ] GA4 + tags (testadas com DebugView).
* [ ] Form submit testado + notificação recebida.
* [ ] Links de WhatsApp verificados (número final).
* [ ] Texto legal (Política/Termos) placeholder ok.

---

### Anexos (opcionais)

* **Script de qualificação (rápido):**

  1. Qual a necessidade? (comprar/locar/BTs)
  2. Área e prazo?
  3. Requisitos de zoneamento/acesso?
  4. Orçamento/etapa de decisão?
  5. Contato e próximo passo

* **Mensagem padrão WhatsApp (investidor):**
  “Olá, sou [NOME/EMPRESA]. Busco [alugar/comprar/BTs] área em Cajamar (~[m²]) para operação [segmento]. Prazo [X meses]. Podemos agendar um papo?”

