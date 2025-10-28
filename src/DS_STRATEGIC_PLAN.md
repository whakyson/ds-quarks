# 🚀 PLANO ESTRATÉGICO - DESIGN SYSTEM QUARKS "ENGENHARIA HUMANA"

## 📊 **DESIGN SYSTEMS DE REFERÊNCIA - ANÁLISE COMPARATIVA**

### **🥇 PRIORIDADE 1: BANCO INTER**
**Por que escolher?**
- ✅ **Fintech brasileiro** - contexto similar à QUARKS +Energia
- ✅ **Laranja como cor primária** (var(--action-primary) similar ao Inter)
- ✅ **Foco em conversão** - botões destacados, CTAs claros
- ✅ **Minimalismo moderno** - clean, objetivo, sem excessos
- ✅ **Mobile-first** - experiência otimizada
- ✅ **Acessibilidade WCAG AA** - inclusivo

**Referências:**
- [Inter Design System (público)](https://inter.co)
- Características: Cards clean, tipografia clara, espaçamento generoso
- **Aplicar:** Componentização, hierarquia visual, micro-interações

---

### **🥈 PRIORIDADE 2: GOOGLE MATERIAL DESIGN 3**
**Por que escolher?**
- ✅ **Documentação impecável** - referência mundial
- ✅ **Sistema de tokens robusto** - color roles, typography scale
- ✅ **Componentes complexos** - data tables, navigation, forms
- ✅ **Dark mode nativo** - design tokens adaptativos
- ✅ **Acessibilidade built-in** - ARIA, keyboard navigation
- ✅ **Motion design** - transições padronizadas

**Referências:**
- [Material Design 3](https://m3.material.io/)
- [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/)
- **Aplicar:** Elevation system, state layers, motion principles

---

### **🥉 PRIORIDADE 3: ANT DESIGN (ALIBABA)**
**Por que escolher?**
- ✅ **Enterprise-grade** - CRMs, dashboards, admin panels
- ✅ **+60 componentes** - biblioteca mais completa do mercado
- ✅ **Tabelas avançadas** - filtros, sorting, pagination
- ✅ **Formulários complexos** - validação, máscaras, wizards
- ✅ **Design tokens** - customização total via CSS variables
- ✅ **TypeScript nativo** - type-safe

**Referências:**
- [Ant Design](https://ant.design/)
- [Ant Design Charts](https://charts.ant.design/)
- **Aplicar:** Data display patterns, form validation, dashboard layouts

---

### **4. POLARIS (SHOPIFY)**
**Por que escolher?**
- ✅ **E-commerce focused** - útil para propostas interativas
- ✅ **UX guidelines** - decisões de design documentadas
- ✅ **Componentes de negócio** - pricing, product cards, checkouts
- ✅ **Accessibility-first** - WCAG AAA em muitos componentes
- ✅ **Design tokens públicos** - fácil adaptação

**Referências:**
- [Polaris Design System](https://polaris.shopify.com/)
- **Aplicar:** E-commerce patterns, pricing components, multi-step forms

---

### **5. CARBON DESIGN SYSTEM (IBM)**
**Por que escolher?**
- ✅ **Enterprise IBM** - sistemas complexos, escaláveis
- ✅ **Acessibilidade AAA** - referência mundial
- ✅ **Data visualization** - charts, graphs, dashboards
- ✅ **Design tokens** - 500+ tokens documentados
- ✅ **Motion system** - animações purpose-driven

**Referências:**
- [Carbon Design System](https://carbondesignsystem.com/)
- **Aplicar:** Accessibility patterns, data viz, motion design

---

### **6. ATLASSIAN DESIGN SYSTEM**
**Por que escolher?**
- ✅ **Produtos complexos** - Jira, Confluence, Trello
- ✅ **Collaboration focused** - comments, mentions, notifications
- ✅ **Design tokens** - modo claro/escuro perfeito
- ✅ **Componentização avançada** - composable components

**Referências:**
- [Atlassian Design System](https://atlassian.design/)
- **Aplicar:** Collaboration patterns, notifications, comments

---

### **7. FLUENT 2 (MICROSOFT)**
**Por que escolher?**
- ✅ **Windows 11 design** - moderno, clean, suave
- ✅ **Acrylic materials** - blur effects, depth
- ✅ **Adaptive design** - desktop + mobile + tablet
- ✅ **Micro-interactions** - subtle, delightful

**Referências:**
- [Fluent 2 Design System](https://fluent2.microsoft.design/)
- **Aplicar:** Depth, blur effects, adaptive layouts

---

### **8. PRIMER (GITHUB)**
**Por que escolher?**
- ✅ **Developer-friendly** - componentes técnicos
- ✅ **Code documentation** - syntax highlighting, code blocks
- ✅ **Design tokens** - CSS variables, customizável
- ✅ **Open-source** - totalmente público

**Referências:**
- [Primer Design System](https://primer.style/)
- **Aplicar:** Code components, technical documentation

---

### **9. ORANGE DESIGN SYSTEM**
**Por que escolher?**
- ✅ **Laranja predominante** - similar à QUARKS
- ✅ **Telecom europeu** - confiança, modernidade
- ✅ **Acessibilidade** - WCAG AA/AAA
- ✅ **Web components** - framework-agnostic

**Referências:**
- [Orange Design System](https://system.design.orange.com/)
- **Aplicar:** Color strategy, accessibility, web components

---

## 🏗️ **ARQUITETURA PROPOSTA**

```
/config                          ← CONFIGURAÇÃO CENTRALIZADA
├── brand.config.ts              ← Logo, cores QUARKS, identidade visual
├── typography.config.ts         ← Fontes (Inter, fallbacks)
├── colors.config.ts             ← Paleta cromática + dark mode
├── spacing.config.ts            ← 8pt grid system
├── radius.config.ts             ← Border radius tokens
├── elevation.config.ts          ← Shadows (Material 3)
├── motion.config.ts             ← Transições, easing curves
├── breakpoints.config.ts        ← Responsive breakpoints
├── components.config.ts         ← Config de TODOS componentes
└── index.ts                     ← Export central

/tokens                          ← DESIGN TOKENS ATÔMICOS
├── primitive.tokens.ts          ← Cores primitivas (hex, rgb)
├── semantic.tokens.ts           ← Cores semânticas (primary, success)
├── component.tokens.ts          ← Tokens específicos de componentes
└── index.ts

/core                            ← SISTEMA CORE
├── ThemeProvider.tsx            ← Provider central de tema
├── useDesignSystem.ts           ← Hook para acessar DS
├── DesignSystemContext.tsx      ← Context API
└── ComponentFactory.tsx         ← Factory para gerar componentes

/utils                           ← UTILITÁRIOS
├── cn.ts                        ← Class name merger (tailwind-merge)
├── tokens.ts                    ← Token utilities
└── validators.ts                ← Validadores de props

/docs-generator                  ← GERADOR DE DOCUMENTAÇÃO
├── ComponentDocGenerator.tsx    ← Gera docs automaticamente
├── PropTable.tsx                ← Tabela de props
└── CodeExporter.tsx             ← Export para Figma Dev Mode
```

---

## 🎨 **SISTEMA DE TOKENS ATÔMICOS**

### **Níveis de Abstração (Material 3 + Ant Design)**

```typescript
// Nível 1: PRIMITIVAS (nunca usadas diretamente)
primitive.orange.50 = '#FFF7ED'
primitive.orange.500 = 'var(--action-primary)'
primitive.orange.900 = '#7C2D12'

// Nível 2: SEMÂNTICOS (mapeados para primitivas)
semantic.primary.default = primitive.orange.500
semantic.primary.hover = primitive.orange.600
semantic.primary.active = primitive.orange.700

// Nível 3: COMPONENTES (usam semânticos)
component.button.primary.bg = semantic.primary.default
component.button.primary.bgHover = semantic.primary.hover
component.card.border = semantic.border.default
```

### **Propagação Automática**
```
Muda primitive.orange.500
  ↓
Atualiza semantic.primary.default
  ↓
Atualiza component.button.primary.bg
  ↓
Todos os botões primários mudam automaticamente ✅
```

---

## 🔄 **METODOLOGIA DE REVISÃO PÁGINA POR PÁGINA**

### **Workflow Proposto:**

```mermaid
Revisão Página → Identifica Padrões → Atualiza Config → Propaga Mudanças → Documenta
```

**Etapas:**

1. **📄 Selecionar Página** (ex: ButtonPage.tsx)
2. **🔍 Revisar Componente** (DesignSystemButton.tsx)
3. **⚙️ Ajustar na Config** (`components.config.ts`)
4. **🚀 Propagar Mudanças** (automático via tokens)
5. **📝 Atualizar Documentação** (auto-gerado)
6. **✅ Aprovar e Seguir** para próxima página

---

## 🛠️ **STACK TECNOLÓGICA RECOMENDADA**

### **Frontend Framework**
- ✅ **React 18+** com TypeScript
- ✅ **Tailwind CSS v4** (CSS-first, design tokens nativos)
- ✅ **Radix UI** (primitivas acessíveis)
- ✅ **Framer Motion** (animações)

### **Design Tokens**
- ✅ **Style Dictionary** (Amazon - exporta para múltiplas plataformas)
- ✅ **CSS Variables** (runtime theming)
- ✅ **Tailwind Config** (build-time optimization)

### **Documentation**
- ✅ **Storybook 7+** (component playground)
- ✅ **MDX** (Markdown + JSX para docs)
- ✅ **React Docgen** (auto-gera prop tables)

### **Code Quality**
- ✅ **ESLint + Prettier** (formatação)
- ✅ **TypeScript Strict Mode**
- ✅ **Husky + Lint-staged** (pre-commit hooks)

### **Testing**
- ✅ **Vitest** (unit tests - mais rápido que Jest)
- ✅ **Testing Library** (component tests)
- ✅ **Playwright** (E2E tests)

### **Build & Deploy**
- ✅ **Vite** (bundler ultrarrápido)
- ✅ **Turborepo** (monorepo se necessário)
- ✅ **Vercel/Netlify** (deploy do DS docs)

### **Figma Integration**
- ✅ **Figma Tokens Plugin** (sync tokens Figma ↔ Code)
- ✅ **Figma Dev Mode** (inspect → code)
- ✅ **Figma REST API** (automação)

---

## 📅 **ROADMAP DE IMPLEMENTAÇÃO**

### **🔵 FASE 1: FUNDAÇÃO (Semana 1-2)**
- [x] Criar estrutura /config
- [x] Definir tokens primitivos
- [x] Configurar brand identity (QUARKS)
- [x] Setup ThemeProvider
- [ ] Integrar logos QUARKS
- [ ] Criar sistema de propagação automática

### **🟢 FASE 2: COMPONENTES CORE (Semana 3-4)**
- [ ] Revisar e refinar 26 componentes
- [ ] Aplicar padrões do Banco Inter
- [ ] Implementar tokens semânticos
- [ ] Criar variants consistentes
- [ ] Testes de acessibilidade

### **🟡 FASE 3: DOCUMENTAÇÃO (Semana 5)**
- [ ] Auto-gerar docs de componentes
- [ ] Criar guias de uso
- [ ] Exemplos de patterns (Material 3)
- [ ] Guidelines de UX Writing
- [ ] Accessibility checklist

### **🟠 FASE 4: SPECIMENS & APLICAÇÕES (Semana 6-7)**
- [ ] CRM Dashboard
- [ ] Proposta Interativa
- [ ] Landing Page
- [ ] Portal do Cliente
- [ ] Site Institucional

### **🔴 FASE 5: INTEGRAÇÃO FIGMA (Semana 8)**
- [ ] Setup Figma Tokens Plugin
- [ ] Sync Design Tokens
- [ ] Dev Mode handoff
- [ ] MCP integration
- [ ] CI/CD pipeline

### **🟣 FASE 6: BACKEND & PRODUÇÃO (Semana 9-10)**
- [ ] API integration
- [ ] Database schema
- [ ] Authentication
- [ ] Deploy production
- [ ] Monitoring & analytics

---

## 🎯 **DECISÕES DE DESIGN BASEADAS EM REFERÊNCIAS**

### **Tipografia** (Inter Bank + Material 3)
```
Família: Inter (variável)
Escala: 12/14/16/18/20/24/32/40/48/64px
Peso: 400 (regular), 500 (medium), 600 (semibold)
Line-height: 1.5 (body), 1.2 (headings)
```

### **Cores** (Banco Inter + Orange DS)
```
Primary: var(--action-primary) (laranja QUARKS)
Secondary: Grayscale (neutro)
Success: #10B981 (verde)
Error: #EF4444 (vermelho)
Warning: #F59E0B (amarelo)
Info: #3B82F6 (azul)
```

### **Espaçamento** (Material 3 - 8pt grid)
```
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px
```

### **Border Radius** (Banco Inter)
```
Botões: rounded-full (pílula)
Cards: rounded-lg (8px)
Inputs: rounded-lg (8px)
Modals: rounded-lg (8px)
Checkbox: rounded-md (6px)
```

### **Elevação** (Material 3)
```
Level 0: none
Level 1: 0 1px 2px rgba(0,0,0,0.05)
Level 2: 0 4px 6px rgba(0,0,0,0.07)
Level 3: 0 10px 15px rgba(0,0,0,0.10)
Level 4: 0 20px 25px rgba(0,0,0,0.15)
```

### **Motion** (Material 3 + Fluent)
```
Duration: 150ms (micro), 200ms (default), 300ms (complex)
Easing: cubic-bezier(0.4, 0.0, 0.2, 1) - ease-in-out
```

---

## 📊 **COMPARAÇÃO DE COMPONENTES**

| Componente | Banco Inter | Material 3 | Ant Design | QUARKS |
|------------|-------------|------------|------------|--------|
| Button | rounded-full | rounded-full | rounded-lg | **rounded-full** ✅ |
| Input | rounded-lg | rounded-md | rounded-lg | **rounded-lg** ✅ |
| Card | rounded-2xl | rounded-xl | rounded-lg | **rounded-lg** ✅ |
| Checkbox | rounded-md | rounded-sm | rounded-sm | **rounded-md** ✅ |
| Radio | rounded-full | rounded-full | rounded-full | **rounded-full** ✅ |
| Badge | rounded-full | rounded-md | rounded-md | **rounded-lg** 🔄 |

---

## 🔐 **PRINCÍPIOS DE ACESSIBILIDADE**

Baseado em **Carbon (IBM) + Polaris (Shopify)**

### **WCAG 2.1 Level AA (mínimo)**
- ✅ Contraste 4.5:1 para texto normal
- ✅ Contraste 3:1 para texto grande
- ✅ Keyboard navigation (Tab, Enter, Esc, Arrow keys)
- ✅ Screen reader support (ARIA labels)
- ✅ Focus visible (outline clara)
- ✅ Error messages descritivas

### **Extras (AAA quando possível)**
- ✅ Contraste 7:1 para texto crítico
- ✅ Skip links para navegação
- ✅ Landmark regions (header, nav, main, footer)
- ✅ Alt text para todas as imagens

---

## 📦 **DELIVERABLES**

### **Para Desenvolvedores**
1. **Component Library** (npm package)
2. **Design Tokens** (JSON, CSS, SCSS, JS)
3. **TypeScript Definitions**
4. **Storybook** (component playground)
5. **API Documentation** (auto-gerada)

### **Para Designers**
1. **Figma Design System** (components, variants, auto-layout)
2. **Figma Tokens** (sincronizados com código)
3. **Design Guidelines** (PDF + web)
4. **Icon Library** (SVG otimizados)
5. **Template Screens** (CRM, Landing, etc)

### **Para Stakeholders**
1. **Brand Guidelines** (logo usage, cores, tipografia)
2. **Accessibility Report** (WCAG compliance)
3. **Performance Metrics** (Lighthouse scores)
4. **Usage Analytics** (componentes mais usados)
5. **ROI Report** (tempo economizado com DS)

---

## 🎓 **RECURSOS DE APRENDIZADO**

### **Design Systems**
- [Design Systems Handbook](https://www.designbetter.co/design-systems-handbook)
- [Atomic Design - Brad Frost](https://atomicdesign.bradfrost.com/)
- [Design Tokens - W3C Community Group](https://design-tokens.github.io/community-group/)

### **Acessibilidade**
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [A11y Project](https://www.a11yproject.com/)
- [Deque University](https://dequeuniversity.com/)

### **Figma**
- [Figma Best Practices](https://www.figma.com/best-practices/)
- [Design Systems in Figma](https://www.figma.com/design-systems/)
- [Figma Dev Mode](https://www.figma.com/dev-mode/)

---

## ✅ **PRÓXIMOS PASSOS IMEDIATOS**

1. ✅ **APROVAR ESTE PLANO**
2. 🔄 **Criar /config com brand QUARKS**
3. 🔄 **Setup sistema de tokens atômicos**
4. 🔄 **Integrar logos QUARKS**
5. 🔄 **Iniciar revisão página por página**

---

**Você aprova este plano estratégico?** 🚀

Podemos começar criando a infraestrutura de configuração centralizada agora mesmo!
