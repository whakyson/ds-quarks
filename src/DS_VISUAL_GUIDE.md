# 🎨 GUIA VISUAL - DESIGN SYSTEM QUARKS

## 📐 **ARQUITETURA DO SISTEMA**

```
┌──────────────────────────────────────────────────────────────────┐
│                    DESIGN SYSTEM QUARKS                          │
│                   "Engenharia Humana"                            │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────────────┐
        │       SISTEMA DE CONFIGURAÇÃO CENTRAL       │
        │              (/config)                      │
        └─────────────────────────────────────────────┘
                    │           │           │
        ┌───────────┴───┐   ┌───┴────┐   ┌─┴──────────┐
        │               │   │        │   │            │
    ┌───▼────┐    ┌────▼───┐  ┌───▼────┐  ┌──▼───────┐
    │ BRAND  │    │ COMP.  │  │ TOKENS │  │  THEME   │
    │ CONFIG │    │ CONFIG │  │        │  │  MANAGER │
    └────┬───┘    └────┬───┘  └───┬────┘  └──┬───────┘
         │             │          │          │
         └─────────────┴──────────┴──────────┘
                       │
         ┌─────────────┴─────────────┐
         │                           │
    ┌────▼─────┐              ┌─────▼────┐
    │  26      │              │  DOCS    │
    │  COMP.   │◄────────────►│  PAGES   │
    └────┬─────┘              └─────┬────┘
         │                           │
         └─────────────┬─────────────┘
                       │
              ┌────────┴────────┐
              │                 │
         ┌────▼────┐      ┌────▼────┐
         │PATTERNS │      │SPECIMENS│
         │         │      │         │
         └─────────┘      └─────────┘
```

---

## 🔄 **FLUXO DE PROPAGAÇÃO**

```
┌─────────────────────────────────────────────────────────┐
│  1. DESENVOLVEDOR/DESIGNER EDITA CONFIG                 │
└───────────────────┬─────────────────────────────────────┘
                    │
                    ▼
        ┌───────────────────────────┐
        │  /config/components.config.ts  │
        │                           │
        │  export const cardConfig = {   │
        │    radius: '8px'  ← MUDOU      │
        │  }                        │
        └───────────┬───────────────┘
                    │
                    ▼
        ┌───────────────────────────┐
        │  SISTEMA DE PROPAGAÇÃO     │
        │  (automático via imports)  │
        └───────────┬───────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐       ┌───────────────┐
│  COMPONENTES  │       │  DOCUMENTAÇÃO │
│  (26 arquivos)│       │  (26 páginas) │
└───────┬───────┘       └───────┬───────┘
        │                       │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐       ┌───────────────┐
│   PATTERNS    │       │   SPECIMENS   │
│  (5 páginas)  │       │  (4 exemplos) │
└───────────────┘       └───────────────┘

RESULTADO: 1 MUDANÇA → TUDO ATUALIZADO ✅
```

---

## 🎨 **HIERARQUIA DE CORES**

```
PRIMITIVAS (Nível 1)
  ├─ orange.50  = #FFF7ED
  ├─ orange.500 = var(--action-primary)  ← COR QUARKS
  └─ orange.900 = #7C2D12
         │
         ▼
SEMÂNTICAS (Nível 2)
  ├─ primary.default = orange.500
  ├─ primary.hover   = orange.600
  └─ primary.active  = orange.700
         │
         ▼
COMPONENTES (Nível 3)
  ├─ button.bg      = primary.default
  ├─ button.bgHover = primary.hover
  └─ card.border    = border.default

EXEMPLO DE MUDANÇA:
  orange.500 var(--action-primary) → #FF8A10
    ↓
  primary.default atualiza
    ↓
  button.bg atualiza
    ↓
  TODOS BOTÕES MUDAM ✅
```

---

## 🎯 **COMPONENTES POR CATEGORIA**

```
INPUTS (7)
  ├─ Input          ✅ rounded-lg
  ├─ Textarea       ✅ rounded-lg
  ├─ Select         ✅ rounded-lg
  ├─ Checkbox       ✅ rounded-md
  ├─ Radio          ✅ rounded-full
  ├─ Switch         ⏳ a revisar
  └─ Slider         ⏳ a revisar

ACTIONS (2)
  ├─ Button         ✅ rounded-full
  └─ Dropdown       ⏳ a revisar

CONTAINERS (2)
  ├─ Card           ✅ rounded-lg
  └─ Dialog         ✅ rounded-lg

DISPLAY (8)
  ├─ Badge          ✅ rounded-lg
  ├─ Avatar         ⏳ rounded-full
  ├─ Skeleton       ⏳ a revisar
  ├─ ProgressBar    ⏳ a revisar
  ├─ Widget         ⏳ a revisar
  ├─ Table          ⏳ a revisar
  ├─ Pagination     ⏳ a revisar
  └─ Breadcrumb     ⏳ a revisar

FEEDBACK (4)
  ├─ Alert          ✅ rounded-lg
  ├─ Toast          ⏳ a revisar
  ├─ Tooltip        ⏳ a revisar
  └─ Stepper        ⏳ a revisar

NAVIGATION (3)
  ├─ Tabs           ⏳ a revisar
  ├─ Accordion      ⏳ a revisar
  └─ FileUpload     ⏳ a revisar

TOTAL: 26 componentes
✅ Atualizados: 10 (38%)
⏳ Pendentes:   16 (62%)
```

---

## 📊 **DESIGN SYSTEMS DE REFERÊNCIA**

```
┌──────────────────────────────────────────────────────┐
│             BANCO INTER (Prioridade 1)               │
│  ┌────────────────────────────────────────────────┐  │
│  │ • Rounded-full nos botões           ✅         │  │
│  │ • Laranja como cor primária         ✅         │  │
│  │ • Minimalismo e clean design        ✅         │  │
│  │ • Loading states                    🔄         │  │
│  │ • Mobile-first approach             ✅         │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│          MATERIAL DESIGN 3 (Prioridade 1)            │
│  ┌────────────────────────────────────────────────┐  │
│  │ • Sistema de tokens robusto         ✅         │  │
│  │ • Focus states sutis                ✅         │  │
│  │ • Elevation/shadows                 ✅         │  │
│  │ • Motion design (easing curves)     ✅         │  │
│  │ • Dark mode nativo                  ✅         │  │
│  │ • Acessibilidade WCAG AA            🔄         │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│            ANT DESIGN (Prioridade 2)                 │
│  ┌────────────────────────────────────────────────┐  │
│  │ • 60+ componentes enterprise        🔄         │  │
│  │ • Tabelas avançadas                 ⏳         │  │
│  │ • Formulários complexos             ⏳         │  │
│  │ • leftIcon/rightIcon props          ✅         │  │
│  │ • Design tokens CSS variables       🔄         │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│     OUTROS (Polaris, Carbon, Fluent, etc)            │
│  ┌────────────────────────────────────────────────┐  │
│  │ • E-commerce patterns               ⏳         │  │
│  │ • Acessibilidade AAA                ⏳         │  │
│  │ • Data visualization                ⏳         │  │
│  │ • Collaboration features            ⏳         │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘

LEGENDA:
✅ Implementado
🔄 Em progresso
⏳ Planejado
```

---

## 🛠️ **METODOLOGIA DE REVISÃO (7 PASSOS)**

```
┌─────────────────────────────────────────────────┐
│ PASSO 1: SELECIONAR PÁGINA                     │
│ • ButtonPage.tsx escolhida                     │
│ • Componente: DesignSystemButton.tsx           │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│ PASSO 2: REVISAR COMPONENTE                    │
│ • Visual (border radius, cores, espaçamento)   │
│ • Código (props, tipos, clean code)            │
│ • Funcionalidade (estados, transições)         │
│ • Acessibilidade (ARIA, keyboard, contrast)    │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│ PASSO 3: IDENTIFICAR MELHORIAS                 │
│ ✅ Border radius: rounded-full (ok)            │
│ ❌ Focus ring: laranja agressivo (mudar)       │
│ ⚠️  Falta: leftIcon, rightIcon (adicionar)     │
│ ⚠️  Falta: loading state (adicionar)           │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│ PASSO 4: ATUALIZAR CONFIG (se necessário)     │
│ /config/components.config.ts                   │
│   buttonConfig.focus.ringColor =               │
│     'hsl(var(--border-active))' ← MUDOU        │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│ PASSO 5: APLICAR MUDANÇAS                      │
│ • Atualizar DesignSystemButton.tsx             │
│ • Adicionar leftIcon, rightIcon props          │
│ • Adicionar loading state                      │
│ • Mudanças propagam para docs/specimens        │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│ PASSO 6: VALIDAR RESULTADO                     │
│ ✅ Visual ok? (border, cores, spacing)         │
│ ✅ Dark mode ok?                                │
│ ✅ Responsive ok?                               │
│ ✅ Acessibilidade ok? (WCAG AA)                │
│ ✅ Performance ok? (Lighthouse)                 │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│ PASSO 7: DOCUMENTAR & SEGUIR                   │
│ • Atualizar COMPONENTS_UPDATE_LOG.md           │
│ • Atualizar ButtonPage.tsx exemplos            │
│ • Commit changes                                │
│ • Seguir para próxima: InputPage               │
└─────────────────────────────────────────────────┘
```

---

## 📅 **ROADMAP VISUAL (10 SEMANAS)**

```
SEMANA 1-2: FUNDAÇÃO ✅
  ┌─────────────────────────────────────┐
  │ • Config centralizado      ✅       │
  │ • Brand identity           ✅       │
  │ • Metodologia              ✅       │
  │ • DSConfigManager          ✅       │
  │ • Documentação             ✅       │
  └─────────────────────────────────────┘

SEMANA 3-4: COMPONENTES CORE ⏳
  ┌─────────────────────────────────────┐
  │ • 26 componentes           10/26    │
  │ • Aplicar padrões Inter    🔄       │
  │ • Tokens semânticos        ⏳       │
  │ • Variants consistentes    🔄       │
  │ • Testes acessibilidade    ⏳       │
  └─────────────────────────────────────┘

SEMANA 5: DOCUMENTAÇÃO ⏳
  ┌─────────────────────────────────────┐
  │ • Auto-gerar docs          ⏳       │
  │ • Guias de uso             ⏳       │
  │ • Patterns (Material 3)    ⏳       │
  │ • UX Writing guidelines    ⏳       │
  │ • Accessibility checklist  ⏳       │
  └─────────────────────────────────────┘

SEMANA 6-7: SPECIMENS & APPS ⏳
  ┌─────────────────────────────────────┐
  │ • CRM Dashboard            ⏳       │
  │ • Proposta Interativa      ⏳       │
  │ • Landing Page             ⏳       │
  │ • Portal do Cliente        ⏳       │
  │ • Site Institucional       ⏳       │
  └─────────────────────────────────────┘

SEMANA 8: INTEGRAÇÃO FIGMA ⏳
  ┌─────────────────────────────────────┐
  │ • Figma Tokens Plugin      ⏳       │
  │ • Sync tokens              ⏳       │
  │ • Dev Mode handoff         ⏳       │
  │ • MCP integration          ⏳       │
  │ • CI/CD pipeline           ⏳       │
  └─────────────────────────────────────┘

SEMANA 9-10: BACKEND & PRODUÇÃO ⏳
  ┌─────────────────────────────────────┐
  │ • API integration          ⏳       │
  │ • Database schema          ⏳       │
  │ • Authentication           ⏳       │
  │ • Deploy production        ⏳       │
  │ • Monitoring & analytics   ⏳       │
  └─────────────────────────────────────┘

PROGRESSO GERAL: ████████░░░░░░░░░░ 20%
```

---

## 🎯 **PRÓXIMA AÇÃO IMEDIATA**

```
┌──────────────────────────────────────────────────┐
│                                                  │
│           🎯 DECISÃO NECESSÁRIA 🎯              │
│                                                  │
│  Escolha uma opção:                             │
│                                                  │
│  [ 1 ] APROVAR E COMEÇAR                        │
│        → Revisar ButtonPage agora               │
│        → IA apresenta análise + recomendações   │
│        → Seguir metodologia de 7 passos         │
│                                                  │
│  [ 2 ] EXPLORAR CONFIG MANAGER                  │
│        → Navegar visualmente                    │
│        → Ver brand, components, tokens          │
│        → Exportar config                        │
│                                                  │
│  [ 3 ] AJUSTAR PLANEJAMENTO                     │
│        → Modificar prioridades                  │
│        → Alterar referências de DS              │
│        → Revisar decisões de design             │
│                                                  │
│  [ 4 ] PERGUNTAS/DÚVIDAS                        │
│        → Esclarecer arquitetura                 │
│        → Entender propagação                    │
│        → Detalhes técnicos                      │
│                                                  │
└──────────────────────────────────────────────────┘

Digite o número da sua escolha: ___
```

---

## 📊 **INDICADORES DE SUCESSO**

```
MÉTRICAS ATUAIS:

Configuração:        ████████████████████ 100%
Documentação:        ████████████████████ 100%
Componentes:         ████████░░░░░░░░░░░░  38%
Patterns:            ░░░░░░░░░░░░░░░░░░░░   0%
Specimens:           ░░░░░░░░░░░░░░░░░░░░   0%
Integração Figma:    ░░░░░░░░░░░░░░░░░░░░   0%

METAS SEMANA 3-4:

Componentes:         ████████████████████ 100%
Acessibilidade:      ████████████████░░░░  80%
Dark Mode:           ████████████████████ 100%
Responsividade:      ████████████████░░░░  80%

METAS SEMANA 5:

Documentação Auto:   ████████████████████ 100%
Guias de Uso:        ████████████████████ 100%
Patterns:            ████████████████░░░░  80%

METAS SEMANA 8:

Figma Tokens:        ████████████████████ 100%
Dev Mode:            ████████████████████ 100%
MCP Integration:     ████████████████████ 100%
```

---

**Qual é a sua escolha?** 🚀
