# 📝 Plano de Refinamento - Sistema de Tipografia
## Design System Engenharia Humana - QUARKS +Energia

---

## 🎯 Objetivo
Criar um sistema tipográfico completo, robusto e bem documentado que preveja **todos os cenários de aplicação** no Design System, com hierarquia clara, paleta de cores de texto refinada e diretrizes práticas de uso.

---

## 📊 FASE 1: AUDITORIA DO ESTADO ATUAL

### 1.1 Problemas Identificados
- ❌ Falta clareza de **onde** e **como** usar cada estilo
- ❌ Hierarquia tipográfica não prevê todos os casos de uso
- ❌ Paleta de cores de texto limitada (apenas 3 variações)
- ❌ Falta mapeamento de aplicações em componentes
- ❌ Line-height e letter-spacing não documentados por contexto
- ❌ Pesos de fonte sem diretrizes claras
- ❌ Faltam exemplos práticos de combinações

### 1.2 Tokens Atuais (globals.css)
```css
/* CORES DE TEXTO - ATUAL (limitado) */
--text-primary: 222 8.3% 18.2%;    /* Neutral 800 */
--text-secondary: 217 7% 45%;       /* Neutral 500 */
--text-tertiary: 220 13% 69%;       /* Neutral 400 */
--text-inverse: 0 0% 100%;          /* Branco */
--text-disabled: 215 15% 85%;       /* Neutral 300 */

/* TAMANHOS - ATUAL (adequado) */
--font-size-xs: 12px      /* Captions, auxiliares */
--font-size-sm: 14px      /* Body secundário */
--font-size-base: 16px    /* Body principal */
--font-size-lg: 18px      /* Body grande */
--font-size-xl: 20px      /* Small headings */
--font-size-2xl: 24px     /* H6-H5 */
--font-size-3xl: 30px     /* H4 */
--font-size-4xl: 36px     /* H3 */
--font-size-5xl: 48px     /* H2 */
--font-size-6xl: 60px     /* H1 */
--font-size-7xl: 72px     /* Display */

/* PESOS - ATUAL (básico) */
--font-weight-light: 300
--font-weight-normal: 400
--font-weight-medium: 500
--font-weight-semibold: 600
--font-weight-bold: 700
--font-weight-extrabold: 800
```

---

## 🎨 FASE 2: NOVA PALETA DE CORES DE TEXTO

### 2.1 Paleta Expandida e Refinada
Criar gradações mais sutis para diferentes níveis de hierarquia:

```css
/* NOVA PALETA DE CORES DE TEXTO */

/* Principais (alto contraste) */
--text-heading: 222 8.3% 18.2%;        /* Neutral 800 - Títulos principais (15.8:1) */
--text-body: 222 8.3% 18.2%;           /* Neutral 800 - Corpo de texto (15.8:1) */
--text-emphasis: 222 8.3% 18.2%;       /* Neutral 800 - Ênfase máxima (15.8:1) */

/* Secundários (médio contraste) */
--text-subheading: 218 11% 30%;        /* Neutral 700 - Subtítulos (9.2:1) */
--text-label: 217 7% 45%;              /* Neutral 500 - Labels e campos (4.6:1) */
--text-caption: 217 7% 45%;            /* Neutral 500 - Captions e auxiliares (4.6:1) */

/* Terciários (baixo contraste) */
--text-muted: 220 13% 69%;             /* Neutral 400 - Textos desenfatizados (2.8:1) */
--text-placeholder: 220 13% 69%;       /* Neutral 400 - Placeholders (2.8:1) */
--text-disabled: 215 15% 85%;          /* Neutral 300 - Desabilitados (1.6:1) */

/* Especiais */
--text-link: 28 100% 50%;              /* Orange 500 - Links e ações (4.52:1 em branco) */
--text-link-hover: 28 100% 45%;        /* Orange 600 - Hover em links */
--text-error: 0 74% 42%;               /* Error 700 - Mensagens de erro (4.7:1) */
--text-success: 142 76% 36%;           /* Green 700 - Mensagens de sucesso (NOVO) */
--text-warning: 38 92% 50%;            /* Amber 500 - Avisos (NOVO) */
--text-inverse: 0 0% 100%;             /* Branco - Texto em fundos escuros */

/* Sobre fundos coloridos */
--text-on-primary: 0 0% 100%;          /* Texto em laranja */
--text-on-error: 0 0% 100%;            /* Texto em vermelho */
--text-on-dark: 0 0% 100%;             /* Texto em fundos escuros */
```

### 2.2 Tabela de Contraste WCAG
| Token | Sobre Branco | Nível WCAG | Uso Recomendado |
|-------|--------------|------------|-----------------|
| `--text-heading` | 15.8:1 | AAA | Títulos H1-H6 |
| `--text-body` | 15.8:1 | AAA | Parágrafos, listas |
| `--text-subheading` | 9.2:1 | AAA | Subtítulos, headings secundários |
| `--text-label` | 4.6:1 | AA+ | Labels de formulários |
| `--text-caption` | 4.6:1 | AA+ | Captions, metadados |
| `--text-muted` | 2.8:1 | Falha | Apenas texto grande (>18px) |
| `--text-placeholder` | 2.8:1 | Falha | Apenas placeholders |
| `--text-disabled` | 1.6:1 | Falha | Estados desabilitados |
| `--text-link` | 4.52:1 | AA | Links (com sublinhado) |

---

## 📐 FASE 3: HIERARQUIA TIPOGRÁFICA COMPLETA

### 3.1 Sistema de Hierarquia Semântica

#### **Display Styles** (Marketing, Landing Pages)
```css
/* Display Large - Hero sections */
font-size: var(--font-size-7xl);      /* 72px */
font-weight: var(--font-weight-bold);  /* 700 */
line-height: 1.1;                      /* 79.2px */
letter-spacing: -0.02em;               /* -1.44px */
color: hsl(var(--text-heading));

/* Display Medium - Section headers */
font-size: var(--font-size-6xl);      /* 60px */
font-weight: var(--font-weight-bold);  /* 700 */
line-height: 1.1;                      /* 66px */
letter-spacing: -0.015em;              /* -0.9px */
color: hsl(var(--text-heading));

/* Display Small - Feature titles */
font-size: var(--font-size-5xl);      /* 48px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.2;                      /* 57.6px */
letter-spacing: -0.01em;               /* -0.48px */
color: hsl(var(--text-heading));
```

#### **Headings** (Conteúdo, Dashboards, Apps)
```css
/* H1 - Page title */
font-size: var(--font-size-4xl);      /* 36px */
font-weight: var(--font-weight-bold);  /* 700 */
line-height: 1.25;                     /* 45px */
letter-spacing: -0.01em;               /* -0.36px */
color: hsl(var(--text-heading));

/* H2 - Section title */
font-size: var(--font-size-3xl);      /* 30px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.3;                      /* 39px */
letter-spacing: -0.008em;              /* -0.24px */
color: hsl(var(--text-heading));

/* H3 - Subsection title */
font-size: var(--font-size-2xl);      /* 24px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.35;                     /* 32.4px */
letter-spacing: -0.006em;              /* -0.144px */
color: hsl(var(--text-heading));

/* H4 - Card title */
font-size: var(--font-size-xl);       /* 20px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.4;                      /* 28px */
letter-spacing: -0.004em;              /* -0.08px */
color: hsl(var(--text-heading));

/* H5 - Small section title */
font-size: var(--font-size-lg);       /* 18px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.45;                     /* 26.1px */
letter-spacing: normal;
color: hsl(var(--text-subheading));

/* H6 - Label heading */
font-size: var(--font-size-base);     /* 16px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.5;                      /* 24px */
letter-spacing: normal;
color: hsl(var(--text-subheading));
```

#### **Body Text** (Conteúdo principal)
```css
/* Body Large - Introduction paragraphs */
font-size: var(--font-size-lg);       /* 18px */
font-weight: var(--font-weight-normal); /* 400 */
line-height: 1.6;                      /* 28.8px */
letter-spacing: normal;
color: hsl(var(--text-body));

/* Body Medium - Default body text */
font-size: var(--font-size-base);     /* 16px */
font-weight: var(--font-weight-normal); /* 400 */
line-height: 1.6;                      /* 25.6px */
letter-spacing: normal;
color: hsl(var(--text-body));

/* Body Small - Secondary content */
font-size: var(--font-size-sm);       /* 14px */
font-weight: var(--font-weight-normal); /* 400 */
line-height: 1.5;                      /* 21px */
letter-spacing: normal;
color: hsl(var(--text-body));
```

#### **Labels e UI Text**
```css
/* Label Large - Form labels */
font-size: var(--font-size-sm);       /* 14px */
font-weight: var(--font-weight-medium); /* 500 */
line-height: 1.4;                      /* 19.6px */
letter-spacing: 0.005em;               /* 0.07px */
color: hsl(var(--text-label));

/* Label Medium - Button text, tabs */
font-size: var(--font-size-sm);       /* 14px */
font-weight: var(--font-weight-medium); /* 500 */
line-height: 1.4;                      /* 19.6px */
letter-spacing: 0.01em;                /* 0.14px */
color: hsl(var(--text-label));

/* Label Small - Badges, tags */
font-size: var(--font-size-xs);       /* 12px */
font-weight: var(--font-weight-medium); /* 500 */
line-height: 1.3;                      /* 15.6px */
letter-spacing: 0.015em;               /* 0.18px */
color: hsl(var(--text-label));
text-transform: uppercase;
```

#### **Captions e Metadata**
```css
/* Caption Large - Image captions */
font-size: var(--font-size-sm);       /* 14px */
font-weight: var(--font-weight-normal); /* 400 */
line-height: 1.4;                      /* 19.6px */
letter-spacing: normal;
color: hsl(var(--text-caption));

/* Caption Small - Timestamps, metadata */
font-size: var(--font-size-xs);       /* 12px */
font-weight: var(--font-weight-normal); /* 400 */
line-height: 1.4;                      /* 16.8px */
letter-spacing: normal;
color: hsl(var(--text-caption));

/* Overline - Category labels */
font-size: var(--font-size-xs);       /* 12px */
font-weight: var(--font-weight-semibold); /* 600 */
line-height: 1.3;                      /* 15.6px */
letter-spacing: 0.08em;                /* 0.96px */
color: hsl(var(--text-caption));
text-transform: uppercase;
```

---

## 🗺️ FASE 4: MAPEAMENTO DE APLICAÇÕES

### 4.1 Componentes de Formulário

#### **Input / Textarea**
- **Label:** Label Large (14px, medium, --text-label)
- **Input Text:** Body Medium (16px, normal, --text-body)
- **Placeholder:** Body Medium (16px, normal, --text-placeholder)
- **Helper Text:** Caption Large (14px, normal, --text-caption)
- **Error Message:** Caption Large (14px, normal, --text-error)

#### **Select / Dropdown**
- **Label:** Label Large (14px, medium, --text-label)
- **Selected Value:** Body Medium (16px, normal, --text-body)
- **Placeholder:** Body Medium (16px, normal, --text-placeholder)
- **Options:** Body Medium (16px, normal, --text-body)

#### **Checkbox / Radio / Switch**
- **Label:** Body Medium (16px, normal, --text-body)
- **Description:** Caption Large (14px, normal, --text-caption)

### 4.2 Componentes de Navegação

#### **Navigation Menu**
- **Menu Item:** Label Medium (14px, medium, --text-label)
- **Menu Item Active:** Label Medium (14px, semibold, --text-link)
- **Submenu Item:** Body Small (14px, normal, --text-body)

#### **Breadcrumb**
- **Breadcrumb Item:** Caption Large (14px, normal, --text-caption)
- **Current Page:** Caption Large (14px, medium, --text-body)
- **Separator:** Caption Large (14px, normal, --text-muted)

#### **Tabs**
- **Tab Label:** Label Medium (14px, medium, --text-label)
- **Active Tab:** Label Medium (14px, semibold, --text-body)

#### **Pagination**
- **Page Number:** Label Medium (14px, medium, --text-label)
- **Current Page:** Label Medium (14px, semibold, --text-body)

### 4.3 Componentes de Feedback

#### **Alert / Toast**
- **Title:** H6 (16px, semibold, --text-heading)
- **Message:** Body Small (14px, normal, --text-body)
- **Action:** Label Medium (14px, medium, --text-link)

#### **Dialog / Modal**
- **Title:** H3 (24px, semibold, --text-heading)
- **Description:** Body Medium (16px, normal, --text-body)
- **Action Button Text:** Label Medium (14px, medium)

#### **Tooltip**
- **Tooltip Text:** Caption Small (12px, normal, --text-inverse)

### 4.4 Componentes de Dados

#### **Table**
- **Header:** Label Medium (14px, semibold, --text-label)
- **Cell:** Body Small (14px, normal, --text-body)
- **Footer:** Caption Large (14px, medium, --text-caption)

#### **Card**
- **Card Title:** H4 (20px, semibold, --text-heading)
- **Card Subtitle:** Body Small (14px, normal, --text-caption)
- **Card Content:** Body Medium (16px, normal, --text-body)
- **Card Footer:** Caption Large (14px, normal, --text-caption)

#### **Badge / Tag**
- **Badge Text:** Label Small (12px, medium, --text-label)

#### **Progress / Stepper**
- **Label:** Label Medium (14px, medium, --text-label)
- **Percentage:** Label Small (12px, semibold, --text-body)
- **Description:** Caption Large (14px, normal, --text-caption)

### 4.5 Componentes de Botão

#### **Button**
- **Primary:** Label Medium (14px, medium, --text-on-primary)
- **Secondary:** Label Medium (14px, medium, --text-body)
- **Large:** Label Large (14px, medium)
- **Small:** Label Small (12px, medium)

### 4.6 Padrões de Conteúdo

#### **Dashboard**
- **Page Title:** H1 (36px, bold, --text-heading)
- **Widget Title:** H4 (20px, semibold, --text-heading)
- **Metric Value:** Display Small (48px, bold, --text-heading)
- **Metric Label:** Caption Large (14px, normal, --text-caption)

#### **Landing Page**
- **Hero Title:** Display Large (72px, bold, --text-heading)
- **Hero Subtitle:** Body Large (18px, normal, --text-body)
- **Section Title:** Display Small (48px, semibold, --text-heading)
- **Feature Title:** H3 (24px, semibold, --text-heading)
- **Feature Description:** Body Medium (16px, normal, --text-body)

#### **Forms**
- **Form Title:** H2 (30px, semibold, --text-heading)
- **Section Title:** H4 (20px, semibold, --text-heading)
- **Field Label:** Label Large (14px, medium, --text-label)
- **Helper Text:** Caption Large (14px, normal, --text-caption)

#### **E-commerce**
- **Product Title:** H3 (24px, semibold, --text-heading)
- **Price:** H4 (20px, bold, --text-heading)
- **Old Price:** Body Medium (16px, normal, --text-muted, strikethrough)
- **Product Description:** Body Medium (16px, normal, --text-body)
- **Specs Label:** Label Medium (14px, medium, --text-label)
- **Specs Value:** Body Small (14px, normal, --text-body)

---

## 📋 FASE 5: DIRETRIZES DE USO

### 5.1 Quando Usar Cada Peso

**Light (300)**
- ❌ Evite - Contraste insuficiente na maioria dos casos
- ✓ Apenas em displays muito grandes (>60px) em fundos coloridos

**Normal (400)**
- ✓ Corpo de texto padrão
- ✓ Parágrafos e listas
- ✓ Captions e metadados

**Medium (500)**
- ✓ Labels de formulários
- ✓ Botões
- ✓ Tabs e navegação
- ✓ Badges e tags

**Semibold (600)**
- ✓ Headings H2-H6
- ✓ Títulos de cards
- ✓ Ênfase em corpo de texto

**Bold (700)**
- ✓ Headings H1
- ✓ Display titles
- ✓ Métricas e valores importantes
- ✓ CTAs primários

**Extrabold (800)**
- ❌ Evite - Muito pesado, usar apenas em branding/logos

### 5.2 Quando Usar Cada Cor

**--text-heading** (Neutral 800)
- ✓ Títulos H1-H6
- ✓ Valores importantes (preços, métricas)
- ✓ Texto que precisa destaque máximo

**--text-body** (Neutral 800)
- ✓ Parágrafos
- ✓ Listas
- ✓ Conteúdo principal

**--text-subheading** (Neutral 700)
- ✓ Subtítulos
- ✓ H5 e H6
- ✓ Categorias

**--text-label** (Neutral 500)
- ✓ Labels de formulários
- ✓ Navegação
- ✓ Tabs
- ✓ Metadados importantes

**--text-caption** (Neutral 500)
- ✓ Timestamps
- ✓ Informações auxiliares
- ✓ Rodapés de componentes

**--text-muted** (Neutral 400)
- ✓ Placeholders
- ✓ Textos desenfatizados
- ⚠️ Apenas texto grande ou não-crítico

**--text-link** (Orange 500)
- ✓ Links clicáveis
- ✓ Ações de texto
- ✓ Elementos interativos
- ⚠️ Sempre com sublinhado ou contexto claro

### 5.3 Line-Height por Contexto

**1.1-1.2** (Apertado)
- ✓ Displays grandes (>48px)
- ✓ Títulos curtos
- ✓ Headers de landing pages

**1.25-1.35** (Médio)
- ✓ Headings H1-H3
- ✓ Títulos de seções

**1.4-1.5** (Padrão)
- ✓ Headings H4-H6
- ✓ Labels
- ✓ UI text
- ✓ Captions

**1.6-1.7** (Confortável)
- ✓ Corpo de texto
- ✓ Parágrafos longos
- ✓ Conteúdo para leitura

### 5.4 Letter-Spacing por Contexto

**-0.02em a -0.01em** (Negativo)
- ✓ Displays muito grandes (>48px)
- ✓ Efeito visual mais compacto

**Normal (0)**
- ✓ Headings H1-H6
- ✓ Corpo de texto
- ✓ Maioria dos casos

**0.005em a 0.01em** (Positivo leve)
- ✓ Labels de UI
- ✓ Botões

**0.05em a 0.08em** (Positivo forte)
- ✓ Texto uppercase
- ✓ Overlines
- ✓ Categorias

---

## 🛠️ FASE 6: IMPLEMENTAÇÃO

### 6.1 Atualização de `globals.css`

1. **Adicionar novos tokens de cor de texto**
2. **Adicionar tokens de line-height**
3. **Adicionar tokens de letter-spacing**
4. **Criar classes utilitárias para estilos semânticos**

### 6.2 Criação de Classes Utilitárias

```css
/* Typography Utility Classes */
.text-display-lg { /* ... */ }
.text-display-md { /* ... */ }
.text-display-sm { /* ... */ }
.text-h1 { /* ... */ }
.text-h2 { /* ... */ }
.text-h3 { /* ... */ }
.text-h4 { /* ... */ }
.text-h5 { /* ... */ }
.text-h6 { /* ... */ }
.text-body-lg { /* ... */ }
.text-body { /* ... */ }
.text-body-sm { /* ... */ }
.text-label-lg { /* ... */ }
.text-label { /* ... */ }
.text-label-sm { /* ... */ }
.text-caption-lg { /* ... */ }
.text-caption { /* ... */ }
.text-overline { /* ... */ }
```

### 6.3 Atualização de `TypographyPage.tsx`

1. **Reorganizar em cards visuais** (igual TokensPage e ColorsPage)
2. **Seção 1:** Paleta de cores de texto com swatches
3. **Seção 2:** Hierarquia completa com exemplos visuais
4. **Seção 3:** Aplicações por componente
5. **Seção 4:** Diretrizes de uso (Dos e Don'ts)
6. **Seção 5:** Combinações recomendadas
7. **Seção 6:** Tabela de acessibilidade

### 6.4 Atualização de Componentes

Revisar e padronizar tipografia em:
- ✓ Todos os 26 componentes em `/components-docs`
- ✓ Todos os patterns em `/patterns`
- ✓ Todos os specimens em `/specimens`
- ✓ Navegação e estrutura geral

---

## ✅ FASE 7: VALIDAÇÃO

### 7.1 Checklist de Acessibilidade
- [ ] Todos os textos atingem contraste mínimo WCAG AA
- [ ] Textos importantes têm contraste AAA
- [ ] Line-heights adequados para leitura
- [ ] Tamanhos de fonte nunca abaixo de 12px
- [ ] Links têm sublinhado ou contexto visual claro

### 7.2 Checklist de Consistência
- [ ] Todos os componentes seguem mesma hierarquia
- [ ] Tokens usados corretamente em todo o DS
- [ ] Nenhum valor hardcoded de tipografia
- [ ] Documentação completa e com exemplos

### 7.3 Checklist de Documentação
- [ ] TypographyPage.tsx atualizada com novo sistema
- [ ] Cada estilo tem exemplo visual
- [ ] Cada componente tem mapeamento tipográfico
- [ ] Diretrizes claras de quando usar cada variação
- [ ] Tabelas de referência rápida

---

## 📦 ENTREGÁVEIS

1. **`globals.css` atualizado** com:
   - Novos tokens de cor de texto
   - Tokens de line-height semânticos
   - Tokens de letter-spacing
   - Classes utilitárias

2. **`TypographyPage.tsx` redesenhada** com:
   - Layout em cards visuais
   - Paleta de cores interativa
   - Hierarquia completa documentada
   - Mapeamento de aplicações
   - Diretrizes práticas
   - Exemplos de combinações

3. **Documentação complementar:**
   - Tabela de mapeamento componente → tipografia
   - Guia rápido de decisão (decision tree)
   - Exemplos de cada padrão (Dashboard, Forms, etc)

4. **Componentes atualizados:**
   - Revisão de tipografia em todos os componentes
   - Aplicação consistente dos novos tokens

---

## 🎯 MÉTRICAS DE SUCESSO

- ✅ 100% dos componentes usando tokens semânticos
- ✅ 0 valores hardcoded de tipografia
- ✅ Contraste WCAG AA em 100% dos textos
- ✅ Documentação completa de todos os cenários
- ✅ Designers conseguem escolher tipografia sem dúvidas
- ✅ Desenvolvedores sabem exatamente qual token usar

---

## ⏱️ ESTIMATIVA DE TEMPO

| Fase | Tempo Estimado |
|------|----------------|
| Auditoria | 30 min (já feito) |
| Definição de paleta | 1h |
| Hierarquia completa | 2h |
| Mapeamento de aplicações | 3h |
| Atualização globals.css | 1h |
| Redesign TypographyPage | 3h |
| Atualização de componentes | 4h |
| Validação e testes | 2h |
| **TOTAL** | **~16h** |

---

## 🚀 PRÓXIMOS PASSOS

1. **Aprovação do plano** ✋ (aguardando)
2. Implementar paleta de cores de texto
3. Atualizar globals.css com novos tokens
4. Redesenhar TypographyPage.tsx
5. Atualizar componentes principais
6. Validação final

---

**Status:** 📋 PLANO COMPLETO - Aguardando aprovação para implementação
**Data:** 27/10/2025
**Autor:** Design System Team - QUARKS +Energia
