# Especificações Técnicas - Animações Premium
## Landing Page Vem Pra Cajamar

## 1. Visão Geral do Projeto

### 1.1 Objetivo
Implementar animações premium e sutis na landing page "Vem Pra Cajamar" para criar uma experiência sofisticada e elegante que reflita a qualidade do público-alvo de investidores e empresários.

### 1.2 Público-Alvo
- Investidores imobiliários sofisticados
- Empresários e executivos
- Proprietários de terras e galpões
- Profissionais do setor logístico

### 1.3 Princípios de Design
- **Sutileza**: Animações elegantes que não distraem do conteúdo
- **Performance**: Otimização para todos os dispositivos
- **Sofisticação**: Efeitos premium que transmitem credibilidade
- **Funcionalidade**: Animações que melhoram a experiência do usuário

## 2. Especificações Técnicas

### 2.1 Stack Tecnológica
- **Frontend**: Next.js 14+ com TypeScript
- **Styling**: Tailwind CSS
- **Animações**: Framer Motion 11+
- **Scroll Animations**: Intersection Observer API + Framer Motion
- **Performance**: React.memo e useMemo para otimização

### 2.2 Bibliotecas Recomendadas
```json
{
  "framer-motion": "^11.0.0",
  "react-intersection-observer": "^9.5.0",
  "lottie-react": "^2.4.0"
}
```

## 3. Animações por Seção

### 3.1 Header/Navegação
**Efeitos Implementados:**
- Fade-in suave do header ao carregar (300ms)
- Backdrop blur progressivo no scroll
- Micro-animação no hover dos links do menu
- Transição suave do menu hambúrguer (400ms)

**Especificações Técnicas:**
```typescript
// Header Animation
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" }
  }
}

// Menu Hover Effect
const linkHover = {
  scale: 1.05,
  transition: { duration: 0.2, ease: "easeInOut" }
}
```

### 3.2 Hero Section
**Efeitos Premium:**
- Parallax sutil no vídeo de background (0.5x velocidade)
- Typewriter effect no título principal
- Fade-in escalonado dos elementos (título → subtítulo → descrição)
- Animação de entrada do traço decorativo

**Implementação:**
```typescript
// Typewriter Effect
const typewriterVariants = {
  hidden: { width: 0 },
  visible: {
    width: "100%",
    transition: {
      duration: 2,
      ease: "easeInOut",
      delay: 0.5
    }
  }
}

// Staggered Children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2
    }
  }
}
```

### 3.3 Seção de E-mail
**Animações Sutis:**
- Slide-in do campo de e-mail da esquerda
- Pulse sutil no botão de envio
- Micro-feedback visual no hover e focus

**Código de Referência:**
```typescript
// Email Input Animation
const emailInputVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}
```

### 3.4 Seção "Progredindo Juntos"
**Efeitos Avançados:**
- Fade-in progressivo dos KPIs com delay escalonado
- Animação de contadores numéricos
- Parallax sutil no background radial
- Hover effects nos cards de estatísticas

**Implementação dos Contadores:**
```typescript
// Counter Animation
const useCountAnimation = (end: number, duration: number = 2) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev < end) {
          return Math.min(prev + Math.ceil(end / (duration * 60)), end);
        }
        return end;
      });
    }, 1000 / 60);
    
    return () => clearInterval(timer);
  }, [end, duration]);
  
  return count;
};
```

### 3.5 Seções de Conteúdo
**Animações de Scroll:**
- Fade-in bottom para títulos e parágrafos
- Slide-in lateral para imagens
- Stagger animation para listas e cards
- Reveal progressivo de elementos

**Configuração do Intersection Observer:**
```typescript
// Scroll Trigger Setup
const scrollVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] // Custom easing
    }
  }
}
```

## 4. Micro-Interações

### 4.1 Botões e CTAs
**Efeitos Premium:**
- Hover com elevação sutil (shadow + scale)
- Ripple effect no click
- Loading states animados
- Gradient shift no hover

**Implementação:**
```typescript
// Premium Button Hover
const buttonVariants = {
  rest: { 
    scale: 1,
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
  },
  hover: { 
    scale: 1.02,
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    transition: { duration: 0.2 }
  },
  tap: { 
    scale: 0.98,
    transition: { duration: 0.1 }
  }
}
```

### 4.2 Cards e Elementos Interativos
**Animações Sofisticadas:**
- Hover com tilt sutil (3D effect)
- Glow effect nos borders
- Smooth transitions entre estados
- Magnetic hover effect

## 5. Performance e Otimização

### 5.1 Boas Práticas
- **Lazy Loading**: Animações carregadas apenas quando necessário
- **Reduced Motion**: Respeitar preferências de acessibilidade
- **GPU Acceleration**: Uso de transform e opacity
- **Debounce**: Otimização de eventos de scroll

### 5.2 Configuração de Performance
```typescript
// Performance Optimizations
const optimizedVariants = {
  hidden: { 
    opacity: 0, 
    transform: "translateY(20px)" // Use transform instead of y
  },
  visible: { 
    opacity: 1, 
    transform: "translateY(0px)",
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
}

// Reduced Motion Support
const prefersReducedMotion = useReducedMotion();
const variants = prefersReducedMotion ? reducedVariants : fullVariants;
```

## 6. Implementação Responsiva

### 6.1 Breakpoints
- **Mobile**: Animações mais sutis, durações reduzidas
- **Tablet**: Efeitos intermediários
- **Desktop**: Animações completas e efeitos premium

### 6.2 Adaptações Mobile
```typescript
// Responsive Animation Config
const responsiveVariants = {
  mobile: {
    duration: 0.3,
    distance: 20
  },
  desktop: {
    duration: 0.6,
    distance: 50
  }
}
```

## 7. Cronograma de Implementação

### Fase 1 (2-3 dias)
- Setup do Framer Motion
- Animações básicas do header e hero
- Configuração do sistema de scroll animations

### Fase 2 (2-3 dias)
- Implementação das animações de seções
- Micro-interações em botões e cards
- Otimizações de performance

### Fase 3 (1-2 dias)
- Testes em diferentes dispositivos
- Ajustes finos e polimento
- Implementação de fallbacks para reduced motion

## 8. Métricas de Sucesso

### 8.1 Performance
- **FCP**: < 1.5s (First Contentful Paint)
- **LCP**: < 2.5s (Largest Contentful Paint)
- **FID**: < 100ms (First Input Delay)
- **CLS**: < 0.1 (Cumulative Layout Shift)

### 8.2 Experiência do Usuário
- Animações fluidas a 60fps
- Tempo de carregamento otimizado
- Compatibilidade cross-browser
- Acessibilidade mantida

## 9. Considerações de Acessibilidade

### 9.1 Reduced Motion
```typescript
// Accessibility Support
const AccessibleMotion = ({ children, ...props }) => {
  const prefersReducedMotion = useReducedMotion();
  
  if (prefersReducedMotion) {
    return <div {...props}>{children}</div>;
  }
  
  return <motion.div {...props}>{children}</motion.div>;
};
```

### 9.2 Focus Management
- Manutenção do foco durante animações
- Skip links para navegação rápida
- Indicadores visuais claros

## 10. Testes e Validação

### 10.1 Checklist de Qualidade
- [ ] Animações funcionam em todos os browsers principais
- [ ] Performance mantida em dispositivos móveis
- [ ] Reduced motion respeitado
- [ ] Não há layout shifts durante animações
- [ ] Micro-interações respondem adequadamente
- [ ] Scroll performance otimizada

### 10.2 Ferramentas de Teste
- Chrome DevTools Performance
- Lighthouse para métricas Core Web Vitals
- Testes manuais em dispositivos reais
- Validação de acessibilidade com axe-core

---

**Nota**: Este documento serve como guia técnico para implementação de animações premium. Todas as animações devem ser testadas e ajustadas conforme necessário para garantir a melhor experiência possível para o público sofisticado da landing page.