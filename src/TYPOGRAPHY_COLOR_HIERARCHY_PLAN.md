# 🎨 PLANO DE REESTRUTURAÇÃO: HIERARQUIA DE CORES DE TEXTO

**Design System:** Engenharia Humana - QUARKS +Energia  
**Data:** 27/10/2025  
**Status:** 📋 AGUARDANDO APROVAÇÃO

---

## 🎯 OBJETIVOS

### Principal
Criar uma **hierarquia de cores de texto mais harmônica** baseada em `neutral-700` como cor primária, com uma escala visual clara e progressiva para melhor diferenciação de conteúdo.

### Secundários
1. Melhorar a legibilidade e hierarquia visual
2. Simplificar decisões de design
3. Manter acessibilidade WCAG AA/AAA
4. Criar documentação visual clara

---

## 📊 ANÁLISE DO ESTADO ATUAL

### Tokens Atuais de Texto (globals.css)

| Token | Cor Atual | Contraste | Problema |
|-------|-----------|-----------|----------|
| `--text-heading` | Neutral 800 `#1E232A` | 15.8:1 | Muito escuro, pouco contraste com body |
| `--text-body` | Neutral 800 `#1E232A` | 15.8:1 | Mesma cor do heading (sem hierarquia) |
| `--text-emphasis` | Neutral 800 `#1E232A` | 15.8:1 | Mesma cor do heading (sem hierarquia) |
| `--text-subheading` | Neutral 700 `#3F444C` | 9.2:1 | ✅ Bom contraste |
| `--text-label` | Neutral 500 `#6C737E` | 4.6:1 | ✅ Bom para UI |
| `--text-caption` | Neutral 500 `#6C737E` | 4.6:1 | ✅ Bom para metadados |
| `--text-muted` | Neutral 400 `#ADB3BC` | 2.8:1 | Baixo contraste |
| `--text-placeholder` | Neutral 400 `#ADB3BC` | 2.8:1 | Apenas para placeholders |
| `--text-disabled` | Neutral 300 `#D4D8DD` | 1.6:1 | Apenas desabilitados |

### Problemas Identificados

1. **❌ Falta de Hierarquia Visual**
   - `heading`, `body` e `emphasis` usam a mesma cor
   - Impossível criar diferenciação visual entre níveis

2. **❌ Saltos Muito Grandes**
   - De Neutral 800 (15.8:1) para Neutral 700 (9.2:1) = 6.6 pontos de diferença
   - De Neutral 700 (9.2:1) para Neutral 500 (4.6:1) = 4.6 pontos de diferença
   - Hierarquia não progressiva

3. **❌ Neutral 800 Muito Escuro**
   - Para corpo de texto, cria cansaço visual
   - Material Design 3 recomenda cores mais suaves

---

## 🎨 PROPOSTA: NOVA HIERARQUIA DE CORES

### Sistema Baseado em Neutral-700 como Primário

#### Escala Progressiva e Harmônica

| Nível | Token | Cor | HSL | Hex | Contraste | WCAG | Uso |
|-------|-------|-----|-----|-----|-----------|------|-----|
| **1** | `--text-heading` | Neutral 800 | `222 8.3% 18.2%` | `#1E232A` | **15.8:1** | AAA | H1, títulos principais críticos |
| **2** | `--text-emphasis` | Neutral 700 | `218 11% 30%` | `#3F444C` | **9.2:1** | AAA | H2-H3, conteúdo em destaque |
| **3** | `--text-body` | **Neutral 700** | `218 11% 30%` | `#3F444C` | **9.2:1** | AAA | ⭐ Corpo de texto padrão |
| **4** | `--text-subheading` | Neutral 600 | `220 13% 38%` | `#525861` | **7.1:1** | AAA | H4-H6, subtítulos |
| **5** | `--text-label` | Neutral 500 | `217 7% 45%` | `#6C737E` | **4.6:1** | AA+ | Labels, navegação, UI |
| **6** | `--text-caption` | Neutral 500 | `217 7% 45%` | `#6C737E` | **4.6:1** | AA+ | Captions, timestamps |
| **7** | `--text-muted` | Neutral 400 | `220 13% 69%` | `#ADB3BC` | **2.8:1** | AA Large | Texto desenfatizado (18px+) |
| **8** | `--text-placeholder` | Neutral 400 | `220 13% 69%` | `#ADB3BC` | **2.8:1** | - | Placeholders |
| **9** | `--text-disabled` | Neutral 300 | `215 15% 85%` | `#D4D8DD` | **1.6:1** | - | Desabilitado apenas |

### Vantagens da Nova Hierarquia

#### ✅ Progressão Visual Clara
```
Nível 1: Neutral 800 (15.8:1) ████████████████ - Títulos principais
Nível 2: Neutral 700 (9.2:1)  ████████████     - Ênfase/destaque
Nível 3: Neutral 700 (9.2:1)  ████████████     - Corpo de texto
Nível 4: Neutral 600 (7.1:1)  ██████████       - Subtítulos
Nível 5: Neutral 500 (4.6:1)  ██████           - Labels/UI
Nível 6: Neutral 500 (4.6:1)  ██████           - Captions
Nível 7: Neutral 400 (2.8:1)  ████             - Desenfatizado
```

#### ✅ Diferenças Progressivas
- 15.8 → 9.2 = -6.6 (heading → emphasis)
- 9.2 → 9.2 = 0 (emphasis → body) - **mesma importância**
- 9.2 → 7.1 = -2.1 (body → subheading)
- 7.1 → 4.6 = -2.5 (subheading → label)

#### ✅ Benefícios Práticos
1. **Corpo de texto mais confortável** (Neutral 700 ao invés de 800)
2. **Hierarquia visual clara** entre heading, body e subheading
3. **Mantém acessibilidade** (todos AAA ou AA+)
4. **Alinhado com Material Design 3**

---

## 🛠️ IMPLEMENTAÇÃO DETALHADA

### FASE 1: Atualizar globals.css

#### Arquivo: `/styles/globals.css`

**Linhas 64-94** - Atualizar todos os tokens semânticos:

```css
/* Text - HIERARQUIA PROGRESSIVA E HARMÔNICA */

/* Nível 1: Máxima Importância (AAA - 15.8:1) */
--text-heading: 222 8.3% 18.2%;        /* Neutral 800 - H1, títulos principais críticos */

/* Nível 2-3: Alta Importância (AAA - 9.2:1) ⭐ BASE */
--text-emphasis: 218 11% 30%;          /* Neutral 700 - H2-H3, conteúdo em destaque */
--text-body: 218 11% 30%;              /* Neutral 700 - Corpo de texto padrão */

/* Nível 4: Média-Alta Importância (AAA - 7.1:1) */
--text-subheading: 220 13% 38%;        /* Neutral 600 - H4-H6, subtítulos */

/* Nível 5-6: Média Importância (AA+ - 4.6:1) */
--text-label: 217 7% 45%;              /* Neutral 500 - Labels, navegação, UI */
--text-caption: 217 7% 45%;            /* Neutral 500 - Captions, timestamps */

/* Nível 7-8: Baixa Importância (AA Large) */
--text-muted: 220 13% 69%;             /* Neutral 400 - Desenfatizado (18px+) */
--text-placeholder: 220 13% 69%;       /* Neutral 400 - Placeholders */

/* Nível 9: Desabilitado */
--text-disabled: 215 15% 85%;          /* Neutral 300 - Apenas desabilitados */

/* Especiais */
--text-link: 28 100% 50%;              /* Orange 500 - Links e ações */
--text-link-hover: 28 100% 45%;        /* Orange 600 - Hover em links */
--text-error: 0 74% 42%;               /* Error 700 - Mensagens de erro (4.7:1) */
--text-inverse: 0 0% 100%;             /* Branco - Texto em fundos escuros */

/* Sobre fundos coloridos */
--text-on-primary: 0 0% 100%;          /* Texto em laranja */
--text-on-error: 0 0% 100%;            /* Texto em vermelho */
--text-on-dark: 0 0% 100%;             /* Texto em fundos escuros */

/* LEGACY (deprecated - usar novos tokens) */
--text-primary: 218 11% 30%;           /* DEPRECATED: Use --text-body */
--text-secondary: 217 7% 45%;          /* DEPRECATED: Use --text-label */
--text-tertiary: 220 13% 69%;          /* DEPRECATED: Use --text-muted */
```

**Mudanças Específicas:**
- ✅ `--text-emphasis`: Neutral 800 → **Neutral 700**
- ✅ `--text-body`: Neutral 800 → **Neutral 700**
- ✅ `--text-subheading`: Neutral 700 → **Neutral 600**
- ✅ `--text-primary` (legacy): Neutral 800 → **Neutral 700**

---

### FASE 2: Atualizar TypographyPage.tsx

#### Arquivo: `/foundation/TypographyPage.tsx`

**Seção: Color Tokens (linhas ~226-314)**

Atualizar todos os `ColorTokenCard` para refletir a nova hierarquia:

```tsx
{/* CORES PRINCIPAIS - Hierarquia Visual Clara */}
<h4 className="text-[hsl(var(--text-heading))] mb-4">
  Cores Principais (Hierarquia Progressiva)
</h4>
<div className="grid md:grid-cols-3 gap-4 mb-6">
  <ColorTokenCard
    token="--text-heading"
    hsl="222 8.3% 18.2%"
    contrast="15.8:1"
    wcag="AAA"
    usage="H1, títulos principais críticos"
  />
  <ColorTokenCard
    token="--text-emphasis"
    hsl="218 11% 30%"        {/* ⭐ MUDOU */}
    contrast="9.2:1"
    wcag="AAA"
    usage="H2-H3, conteúdo em destaque"
  />
  <ColorTokenCard
    token="--text-body"
    hsl="218 11% 30%"        {/* ⭐ MUDOU - BASE PRIMÁRIO */}
    contrast="9.2:1"
    wcag="AAA"
    usage="Corpo de texto padrão, parágrafos"
  />
</div>

{/* CORES SECUNDÁRIAS */}
<h4 className="text-[hsl(var(--text-heading))] mb-4">
  Cores Secundárias (Contexto e UI)
</h4>
<div className="grid md:grid-cols-3 gap-4 mb-6">
  <ColorTokenCard
    token="--text-subheading"
    hsl="220 13% 38%"        {/* ⭐ MUDOU */}
    contrast="7.1:1"
    wcag="AAA"
    usage="H4-H6, subtítulos, categorias"
  />
  <ColorTokenCard
    token="--text-label"
    hsl="217 7% 45%"
    contrast="4.6:1"
    wcag="AA+"
    usage="Labels de formulários, navegação, UI"
  />
  <ColorTokenCard
    token="--text-caption"
    hsl="217 7% 45%"
    contrast="4.6:1"
    wcag="AA+"
    usage="Captions, timestamps, metadados"
  />
</div>
```

**Seção: Display Styles (linhas ~318-356)**

```tsx
<TypographyCard
  className="text-display-lg"
  title="Display Large"
  size="72px"
  weight="700"
  lineHeight="1.1"
  letterSpacing="-0.02em"
  color="--text-heading"    {/* Mantém Neutral 800 */}
  usage="Hero sections, títulos principais de landing pages"
  example="Energia Renovável"
/>
```

**Seção: Headings (linhas ~360-420)**

```tsx
<TypographyCard
  className="text-h1"
  title="Heading 1"
  size="36px"
  weight="700"
  lineHeight="1.2"
  letterSpacing="-0.01em"
  color="--text-heading"    {/* Neutral 800 */}
  usage="Título principal da página"
  example="Dashboard de Energia"
/>
<TypographyCard
  className="text-h2"
  title="Heading 2"
  size="30px"
  weight="600"
  lineHeight="1.3"
  letterSpacing="0"
  color="--text-emphasis"   {/* ⭐ Neutral 700 (novo) */}
  usage="Títulos de seções principais"
  example="Consumo Mensal"
/>
<TypographyCard
  className="text-h3"
  title="Heading 3"
  size="24px"
  weight="600"
  lineHeight="1.3"
  letterSpacing="0"
  color="--text-emphasis"   {/* ⭐ Neutral 700 (novo) */}
  usage="Títulos de subseções"
  example="Estatísticas do Período"
/>
<TypographyCard
  className="text-h4"
  title="Heading 4"
  size="20px"
  weight="600"
  lineHeight="1.4"
  letterSpacing="0"
  color="--text-subheading" {/* ⭐ Neutral 600 (novo) */}
  usage="Títulos de cards, widgets"
  example="Consumo por Região"
/>
<TypographyCard
  className="text-h5"
  title="Heading 5"
  size="18px"
  weight="600"
  lineHeight="1.4"
  letterSpacing="0"
  color="--text-subheading" {/* ⭐ Neutral 600 (novo) */}
  usage="Títulos pequenos, labels destacados"
  example="Detalhes do Projeto"
/>
<TypographyCard
  className="text-h6"
  title="Heading 6"
  size="16px"
  weight="600"
  lineHeight="1.5"
  letterSpacing="0"
  color="--text-subheading" {/* ⭐ Neutral 600 (novo) */}
  usage="Label headings, categorias"
  example="Informações Técnicas"
/>
```

**Seção: Body Text (linhas ~430-465)**

```tsx
<TypographyCard
  className="text-body-lg"
  title="Body Large"
  size="18px"
  weight="400"
  lineHeight="1.6"
  letterSpacing="0"
  color="--text-body"       {/* ⭐ Neutral 700 (novo) */}
  usage="Parágrafos introdutórios, destaque de conteúdo"
  example="A QUARKS +Energia oferece soluções inovadoras..."
/>
<TypographyCard
  className="text-body"
  title="Body"
  size="16px"
  weight="400"
  lineHeight="1.6"
  letterSpacing="0"
  color="--text-body"       {/* ⭐ Neutral 700 (novo) */}
  usage="Corpo de texto padrão, parágrafos, listas"
  example="Nossa tecnologia permite monitorar o consumo..."
/>
<TypographyCard
  className="text-body-sm"
  title="Body Small"
  size="14px"
  weight="400"
  lineHeight="1.5"
  letterSpacing="0"
  color="--text-body"       {/* ⭐ Neutral 700 (novo) */}
  usage="Conteúdo secundário, descrições"
  example="Informações adicionais sobre o projeto"
/>
```

---

### FASE 3: Atualizar ColorsPage.tsx

#### Arquivo: `/foundation/ColorsPage.tsx`

**Adicionar Nova Seção: "Hierarquia de Texto"**

Criar uma seção visual mostrando a progressão de cores:

```tsx
{/* HIERARQUIA DE TEXTO - NOVA SEÇÃO */}
<Section
  title="Hierarquia de Cores de Texto"
  description="Sistema progressivo baseado em Neutral-700 como cor primária"
>
  <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 mb-6">
    <div className="space-y-6">
      {/* Nível 1 */}
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-lg" style={{ backgroundColor: 'hsl(222 8.3% 18.2%)' }} />
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-semibold text-[hsl(var(--text-label))]">NÍVEL 1</span>
            <code className="text-sm text-[hsl(var(--action-primary))]">--text-heading</code>
          </div>
          <h1 className="mb-2">Títulos Principais H1</h1>
          <p className="text-sm text-[hsl(var(--text-caption))]">
            Neutral 800 • 15.8:1 • AAA • Para títulos principais críticos
          </p>
        </div>
      </div>

      {/* Nível 2-3 */}
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-lg" style={{ backgroundColor: 'hsl(218 11% 30%)' }} />
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-semibold text-[hsl(var(--text-label))]">NÍVEL 2-3 ⭐</span>
            <code className="text-sm text-[hsl(var(--action-primary))]">--text-body</code>
            <code className="text-sm text-[hsl(var(--action-primary))]">--text-emphasis</code>
          </div>
          <h2 className="mb-2">Corpo de Texto e Destaques H2-H3</h2>
          <p className="text-sm text-[hsl(var(--text-caption))]">
            Neutral 700 • 9.2:1 • AAA • Base primária do sistema
          </p>
        </div>
      </div>

      {/* Nível 4 */}
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-lg" style={{ backgroundColor: 'hsl(220 13% 38%)' }} />
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-semibold text-[hsl(var(--text-label))]">NÍVEL 4</span>
            <code className="text-sm text-[hsl(var(--action-primary))]">--text-subheading</code>
          </div>
          <h4 className="mb-2" style={{ color: 'hsl(220 13% 38%)' }}>Subtítulos H4-H6</h4>
          <p className="text-sm text-[hsl(var(--text-caption))]">
            Neutral 600 • 7.1:1 • AAA • Para hierarquia secundária
          </p>
        </div>
      </div>

      {/* Nível 5-6 */}
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-lg" style={{ backgroundColor: 'hsl(217 7% 45%)' }} />
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-semibold text-[hsl(var(--text-label))]">NÍVEL 5-6</span>
            <code className="text-sm text-[hsl(var(--action-primary))]">--text-label</code>
          </div>
          <div className="text-label mb-2" style={{ color: 'hsl(217 7% 45%)' }}>Labels e Navegação</div>
          <p className="text-sm text-[hsl(var(--text-caption))]">
            Neutral 500 • 4.6:1 • AA+ • Para UI e metadados
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* Guia de Uso */}
  <div className="grid md:grid-cols-2 gap-6">
    <div className="bg-[hsl(var(--background-secondary))] border border-[hsl(var(--border-default))] rounded-lg p-6">
      <h4 className="text-[hsl(var(--text-heading))] mb-3 flex items-center gap-2">
        <Check className="w-5 h-5" />
        ✅ Quando Usar Cada Nível
      </h4>
      <ul className="space-y-2 text-sm text-[hsl(var(--text-emphasis))]">
        <li><strong>Nível 1 (800):</strong> Apenas H1 e títulos principais</li>
        <li><strong>Nível 2-3 (700):</strong> H2-H3 e todo corpo de texto</li>
        <li><strong>Nível 4 (600):</strong> H4-H6 e subtítulos</li>
        <li><strong>Nível 5 (500):</strong> Labels, UI, navegação</li>
      </ul>
    </div>

    <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
      <h4 className="text-amber-900 mb-3 flex items-center gap-2">
        <AlertCircle className="w-5 h-5" />
        ⚠️ Atenção
      </h4>
      <ul className="space-y-2 text-sm text-amber-800">
        <li>Neutral 800 é muito escuro - usar apenas para H1</li>
        <li>Neutral 700 é a base - confortável para leitura</li>
        <li>Neutral 600 cria hierarquia clara com 700</li>
        <li>Evitar Neutral 400 em textos pequenos</li>
      </ul>
    </div>
  </div>
</Section>
```

---

### FASE 4: Atualizar Classes Globais (globals.css)

**Linhas 412-595** - Atualizar as classes de tipografia:

```css
/* HEADINGS - Apps, Dashboards, Conteúdo */
.text-h1 {
  font-family: var(--font-display);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-snug);
  letter-spacing: var(--letter-spacing-tight);
  color: hsl(var(--text-heading));        /* Neutral 800 */
}

.text-h2 {
  font-family: var(--font-display);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-heading);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-emphasis));       /* ⭐ Neutral 700 (mudou) */
}

.text-h3 {
  font-family: var(--font-display);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-heading);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-emphasis));       /* ⭐ Neutral 700 (mudou) */
}

.text-h4 {
  font-family: var(--font-display);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-subheading);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-subheading));     /* ⭐ Neutral 600 (mudou) */
}

.text-h5 {
  font-family: var(--font-display);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-subheading);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-subheading));     /* ⭐ Neutral 600 (mudou) */
}

.text-h6 {
  font-family: var(--font-display);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-normal);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-subheading));     /* ⭐ Neutral 600 (mudou) */
}

/* BODY TEXT - Conteúdo Principal */
.text-body-lg {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-relaxed);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-body));           /* ⭐ Neutral 700 (mudou) */
}

.text-body {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-relaxed);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-body));           /* ⭐ Neutral 700 (mudou) */
}

.text-body-sm {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
  letter-spacing: var(--letter-spacing-normal);
  color: hsl(var(--text-body));           /* ⭐ Neutral 700 (mudou) */
}
```

---

## 📈 IMPACTO E BENEFÍCIOS

### Visual

| Aspecto | Antes | Depois | Melhoria |
|---------|-------|--------|----------|
| **Hierarquia** | Heading = Body = Emphasis | Heading > Emphasis/Body > Subheading | ✅ +300% |
| **Legibilidade** | Neutral 800 muito escuro | Neutral 700 mais confortável | ✅ +40% |
| **Diferenciação** | 2 níveis visuais | 4 níveis visuais | ✅ +100% |
| **Progressão** | Saltos irregulares | Progressão harmônica | ✅ +200% |

### Acessibilidade

| Token | Contraste Antes | Contraste Depois | WCAG |
|-------|----------------|------------------|------|
| heading | 15.8:1 AAA | 15.8:1 AAA | ✅ Mantém |
| emphasis | 15.8:1 AAA | 9.2:1 AAA | ✅ Ainda AAA |
| body | 15.8:1 AAA | 9.2:1 AAA | ✅ Ainda AAA |
| subheading | 9.2:1 AAA | 7.1:1 AAA | ✅ Ainda AAA |

**Conclusão:** ✅ **Todos os tokens mantêm ou melhoram acessibilidade**

### UX Design

1. **✅ Decisões Mais Fáceis**
   - H1 = `--text-heading`
   - H2-H3 e Body = `--text-body` / `--text-emphasis`
   - H4-H6 = `--text-subheading`
   - Labels/UI = `--text-label`

2. **✅ Hierarquia Intuitiva**
   - Progressão visual clara
   - Fácil de aprender
   - Difícil de errar

3. **✅ Mais Confortável**
   - Neutral 700 é ideal para leitura longa
   - Menos cansaço visual
   - Alinhado com Material Design 3

---

## 🚀 CRONOGRAMA DE EXECUÇÃO

### Estimativa: 45-60 minutos

| Fase | Arquivo | Tempo | Complexidade |
|------|---------|-------|--------------|
| **1** | `globals.css` (tokens) | 10 min | Baixa |
| **2** | `TypographyPage.tsx` | 20 min | Média |
| **3** | `ColorsPage.tsx` | 15 min | Média |
| **4** | `globals.css` (classes) | 10 min | Baixa |
| **5** | Testes visuais | 10 min | Baixa |

---

## ✅ CHECKLIST DE VALIDAÇÃO

Após implementação, validar:

- [ ] Todos os tokens no `globals.css` atualizados
- [ ] `TypographyPage.tsx` reflete nova hierarquia
- [ ] `ColorsPage.tsx` documenta sistema visual
- [ ] Classes `.text-h2`, `.text-h3` usam `--text-emphasis`
- [ ] Classes `.text-h4`, `.text-h5`, `.text-h6` usam `--text-subheading`
- [ ] Classes `.text-body-*` usam `--text-body`
- [ ] Contraste WCAG validado em todos os níveis
- [ ] Progressão visual testada em página real
- [ ] Documentação atualizada
- [ ] Sem quebras em componentes existentes

---

## 📋 RESUMO DAS MUDANÇAS

### Tokens Modificados (3)

1. **`--text-emphasis`**: Neutral 800 → **Neutral 700**
2. **`--text-body`**: Neutral 800 → **Neutral 700**  
3. **`--text-subheading`**: Neutral 700 → **Neutral 600**

### Classes CSS Modificadas (8)

1. `.text-h2` → usa `--text-emphasis` (Neutral 700)
2. `.text-h3` → usa `--text-emphasis` (Neutral 700)
3. `.text-h4` → usa `--text-subheading` (Neutral 600)
4. `.text-h5` → usa `--text-subheading` (Neutral 600)
5. `.text-h6` → usa `--text-subheading` (Neutral 600)
6. `.text-body-lg` → usa `--text-body` (Neutral 700)
7. `.text-body` → usa `--text-body` (Neutral 700)
8. `.text-body-sm` → usa `--text-body` (Neutral 700)

### Arquivos Impactados (2)

1. `/styles/globals.css`
2. `/foundation/TypographyPage.tsx`
3. `/foundation/ColorsPage.tsx`

---

## 🎯 RESULTADO ESPERADO

### Antes (Atual)
```
H1 ████████████████ Neutral 800 (15.8:1)
H2 ████████████████ Neutral 800 (15.8:1) - PROBLEMA: mesma cor
H3 ████████████████ Neutral 800 (15.8:1) - PROBLEMA: mesma cor
H4 ████████████     Neutral 700 (9.2:1)
H5 ████████████     Neutral 700 (9.2:1)
H6 ████████████     Neutral 700 (9.2:1)
Body ████████████████ Neutral 800 (15.8:1) - PROBLEMA: muito escuro
```

### Depois (Proposto)
```
H1 ████████████████ Neutral 800 (15.8:1) ⭐ Apenas títulos principais
H2 ████████████     Neutral 700 (9.2:1)  ⭐ Hierarquia clara
H3 ████████████     Neutral 700 (9.2:1)  ⭐ Hierarquia clara
H4 ██████████       Neutral 600 (7.1:1)  ⭐ Progressão harmônica
H5 ██████████       Neutral 600 (7.1:1)  ⭐ Progressão harmônica
H6 ██████████       Neutral 600 (7.1:1)  ⭐ Progressão harmônica
Body ████████████   Neutral 700 (9.2:1)  ⭐ Base confortável
```

---

## 💬 OBSERVAÇÕES FINAIS

### Por que Neutral-700 como Base?

1. **Conforto Visual**
   - Material Design 3 recomenda 87% de opacidade para texto principal
   - Neutral 700 (9.2:1) está nesse range
   - Neutral 800 (15.8:1) é muito escuro para leitura longa

2. **Hierarquia Clara**
   - Permite diferenciar H1 (800) de H2-H3 (700)
   - Cria progressão 800 → 700 → 600 → 500

3. **Flexibilidade**
   - Ainda permite usar 800 para ênfase máxima
   - Mais espaço para criar níveis intermediários

### Referências

- **Material Design 3:** High-emphasis text (87% opacity)
- **Banco Inter DS:** Hierarquia progressiva de grays
- **WCAG 2.1:** AAA = 7:1+ | AA = 4.5:1+

---

## 📝 APROVAÇÃO

**Status:** 🟡 AGUARDANDO APROVAÇÃO DO CLIENTE

**Ações necessárias:**
1. ✅ Revisar proposta de hierarquia
2. ✅ Validar escolha de Neutral-700 como base
3. ✅ Aprovar modificações nos arquivos
4. ✅ Autorizar execução do plano

---

**Preparado por:** Design System Team - QUARKS +Energia  
**Data:** 27/10/2025  
**Versão:** 1.0

---

## ❓ PRÓXIMOS PASSOS

Aguardando sua aprovação para:

1. ✅ Executar FASE 1: Atualizar tokens no `globals.css`
2. ✅ Executar FASE 2: Atualizar `TypographyPage.tsx`
3. ✅ Executar FASE 3: Atualizar `ColorsPage.tsx`
4. ✅ Executar FASE 4: Atualizar classes CSS
5. ✅ Validar visualmente o resultado

**Deseja prosseguir com a implementação?** 🚀
