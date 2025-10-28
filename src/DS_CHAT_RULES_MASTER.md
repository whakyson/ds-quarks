# 📋 REGRAS MESTRAS - DESIGN SYSTEM ENGENHARIA HUMANA

**Design System:** Engenharia Humana - QUARKS +Energia  
**Data de Criação:** 27/10/2025  
**Status:** ✅ DOCUMENTO OFICIAL DE REGRAS

---

## 🎯 ÍNDICE DE REGRAS

1. [Hierarquia de Cores de Texto](#1-hierarquia-de-cores-de-texto)
2. [Sistema de Tokens de Texto](#2-sistema-de-tokens-de-texto)
3. [Border Radius Padrão Absoluto](#3-border-radius-padrão-absoluto)
4. [Regras de Implementação](#4-regras-de-implementação)

---

## 1. HIERARQUIA DE CORES DE TEXTO

### 📊 REGRA FUNDAMENTAL

**Neutral-700 (`hsl(218 11% 30%)`) é a COR BASE para corpo de texto.**

### 🎨 Sistema de 4 Níveis Progressivos

#### Nível 1: Máxima Importância
```css
--text-heading: hsl(222 8.3% 18.2%);  /* Neutral 800 */
```
- **Uso:** H1, títulos principais críticos
- **Contraste:** AAA (15.8:1)
- **Quando usar:** Apenas títulos de página, headings H1

#### Nível 2-3: Alta Importância ⭐ BASE
```css
--text-body: hsl(218 11% 30%);      /* Neutral 700 */
--text-emphasis: hsl(218 11% 30%);  /* Neutral 700 */
```
- **Uso:** 
  - `text-body`: Corpo de texto padrão, parágrafos
  - `text-emphasis`: H2-H3, conteúdo em destaque
- **Contraste:** AAA (9.2:1)
- **Quando usar:** 80% do texto da aplicação

#### Nível 4: Média-Alta Importância
```css
--text-subheading: hsl(220 13% 38%);  /* Neutral 600 */
```
- **Uso:** H4-H6, subtítulos, categorias
- **Contraste:** AAA (7.1:1)
- **Quando usar:** Headings secundários

#### Nível 5-6: Média Importância
```css
--text-label: hsl(217 7% 45%);      /* Neutral 500 */
--text-caption: hsl(217 7% 45%);    /* Neutral 500 */
```
- **Uso:**
  - `text-label`: Labels, navegação, UI
  - `text-caption`: Captions, timestamps, metadados
- **Contraste:** AA+ (4.6:1)
- **Quando usar:** Elementos de interface e metadados

#### Nível 7-8: Baixa Importância
```css
--text-muted: hsl(220 13% 69%);        /* Neutral 400 */
--text-placeholder: hsl(220 13% 69%);  /* Neutral 400 */
```
- **Uso:**
  - `text-muted`: Textos desenfatizados (≥18px)
  - `text-placeholder`: Placeholders de inputs
- **Contraste:** AA Large (2.8:1)
- **Quando usar:** Textos de baixa prioridade visual

---

## 2. SISTEMA DE TOKENS DE TEXTO

### ✅ TOKENS APROVADOS (USE ESTES)

```css
/* HIERARQUIA COMPLETA */
--text-heading      /* Neutral 800 - H1 */
--text-emphasis     /* Neutral 700 - H2-H3, Destaque */
--text-body         /* Neutral 700 - Parágrafos, Corpo */
--text-subheading   /* Neutral 600 - H4-H6 */
--text-label        /* Neutral 500 - Labels, UI */
--text-caption      /* Neutral 500 - Captions, Meta */
--text-muted        /* Neutral 400 - Desenfatizado */
--text-placeholder  /* Neutral 400 - Placeholders */
```

### ❌ TOKENS DEPRECADOS (NÃO USE)

```css
/* LEGACY - Mantidos apenas para compatibilidade */
--text-primary      /* ❌ Use --text-body ou --text-heading */
--text-secondary    /* ❌ Use --text-label */
--text-tertiary     /* ❌ Use --text-muted */
```

### 📋 GUIA DE MIGRAÇÃO

| Legacy | Novo Token | Contexto |
|--------|-----------|----------|
| `--text-primary` em parágrafos | `--text-body` | Corpo de texto |
| `--text-primary` em H2-H6 | `--text-emphasis` ou `--text-subheading` | Títulos |
| `--text-secondary` em labels | `--text-label` | Labels de formulário |
| `--text-secondary` em UI | `--text-label` | Navegação |
| `--text-tertiary` em meta | `--text-muted` | Timestamps, etc |

### 🎯 REGRAS DE USO

1. **NUNCA especifique cores inline em headings**
   ```tsx
   // ❌ ERRADO
   <h4 className="text-[hsl(var(--text-emphasis))]">Título</h4>
   
   // ✅ CORRETO
   <h4>Título</h4>  // Usa hierarquia automática
   ```

2. **Use tokens semânticos, não valores HSL diretos**
   ```tsx
   // ❌ ERRADO
   <p className="text-[hsl(218 11% 30%)]">Texto</p>
   
   // ✅ CORRETO
   <p className="text-[hsl(var(--text-body))]">Texto</p>
   ```

3. **Prefira classes globais quando possível**
   ```tsx
   // 🥇 MELHOR
   <p>Texto</p>  // Usa .text-body automaticamente
   
   // ✅ BOM
   <p className="text-[hsl(var(--text-body))]">Texto</p>
   
   // ❌ EVITAR
   <p className="text-[hsl(var(--text-emphasis))]">Texto</p>
   ```

---

## 3. BORDER RADIUS PADRÃO ABSOLUTO

### 🏆 REGRA DE OURO

**4px (`--radius-sm`) é o PADRÃO ABSOLUTO.**

```
"Quando em dúvida, use 4px. Sempre."
```

### ✅ PADRÃO (90% dos casos)

```css
--radius-sm: 0.25rem;  /* 4px ⭐ PADRÃO ABSOLUTO */
```

**Use 4px em:**
- ✅ Todos os botões
- ✅ Todos os inputs e textareas
- ✅ Todos os cards (padrão)
- ✅ Todos os badges e tags
- ✅ Todos os avatares (padrão)
- ✅ Todos os modals e dialogs
- ✅ Todos os dropdowns e menus
- ✅ Todos os toasts e notifications
- ✅ Todos os tooltips
- ✅ Todas as tabelas
- ✅ Todos os accordions
- ✅ Todos os tabs
- ✅ Todos os progress bars
- ✅ Todos os alerts

### ⚠️ EXCEÇÕES JUSTIFICADAS (10% dos casos)

#### Exceção 1: Landing Pages e Marketing
```css
--radius-2xl: 1.5rem;  /* 24px */
--radius-3xl: 2rem;    /* 32px */
```
- **Uso:** Hero sections, CTAs principais em landing pages
- **Justificativa:** Criar impacto visual e diferenciação
- **Requer:** Aprovação do Design System Team

#### Exceção 2: Avatares e Ícones Circulares
```css
--radius-full: 9999px;
```
- **Uso:** Profile pictures, badges circulares
- **Justificativa:** Padrão universal de UI
- **Requer:** Uso específico para avatares

#### Exceção 3: Floating Action Buttons (FAB)
```css
--radius-full: 9999px;
```
- **Uso:** Botões de ação flutuantes
- **Justificativa:** Convenção Material Design
- **Requer:** Apenas para FABs

### ❌ NUNCA FAÇA

```
- ❌ Não use valores diferentes de 4px sem justificativa escrita
- ❌ Não misture múltiplos radius na mesma interface
- ❌ Não use valores arbitrários (7px, 15px, 20px)
- ❌ Não copie radius de outros Design Systems
- ❌ Não use radius-lg/xl/2xl por "preferência pessoal"
- ❌ Não quebre a consistência visual do sistema
```

### 📝 PROCESSO DE APROVAÇÃO DE EXCEÇÕES

Para usar qualquer radius diferente de 4px:

1. **Documente com comentário no código**
   ```tsx
   // Exceção aprovada: Hero section landing page
   // Justificativa: Criar impacto visual diferenciado
   // Aprovado por: Design System Team - 27/10/2025
   <div className="rounded-3xl">...</div>
   ```

2. **Revisão pelo Design System Team**
   - Abra issue no repositório
   - Apresente justificativa de UX/branding
   - Aguarde aprovação

3. **Aplicação consistente**
   - Use a mesma exceção em contextos similares
   - Documente padrão para reuso futuro

---

## 4. REGRAS DE IMPLEMENTAÇÃO

### 📏 Tipografia - NUNCA use Tailwind classes

```tsx
// ❌ PROIBIDO - Não use classes Tailwind para tipografia
<h1 className="text-4xl font-bold">Título</h1>
<p className="text-base leading-relaxed">Texto</p>

// ✅ CORRETO - Use hierarquia automática
<h1>Título</h1>  // globals.css define tudo
<p>Texto</p>     // globals.css define tudo
```

**Motivo:** O `globals.css` define hierarquia completa. Classes Tailwind sobrescrevem e quebram o sistema.

### 🎨 Cores de Texto - Use tokens semânticos

```tsx
// ❌ ERRADO - Valores diretos
<p className="text-gray-700">Texto</p>
<span className="text-gray-500">Label</span>

// ✅ CORRETO - Tokens semânticos
<p className="text-[hsl(var(--text-body))]">Texto</p>
<span className="text-[hsl(var(--text-label))]">Label</span>

// 🥇 MELHOR - Classes automáticas
<p>Texto</p>      // Usa --text-body automaticamente
<span className="text-caption">Label</span>
```

### 📐 Border Radius - 4px é o padrão

```tsx
// ❌ ERRADO - Valores arbitrários
<button className="rounded-lg">Botão</button>
<div className="rounded-xl">Card</div>

// ✅ CORRETO - Padrão 4px
<button className="rounded-sm">Botão</button>
<div className="rounded-sm">Card</div>

// ⚠️ EXCEÇÃO - Apenas se justificado
<div className="rounded-3xl">
  {/* Hero section landing page - aprovado 27/10/2025 */}
</div>
```

### 🔄 Propagação Automática

**Regra:** Mudanças em `globals.css` devem se propagar automaticamente.

```css
/* globals.css */
:root {
  --text-body: hsl(218 11% 30%);
}

.text-body, p {
  color: hsl(var(--text-body));
}
```

**Resultado:** Ao mudar `--text-body` no `:root`, TODOS os parágrafos atualizam automaticamente.

**Proibido:** Sobrescrever com valores inline que quebram propagação.

### 📱 Responsividade

**Regra:** Use breakpoints padrão do Tailwind.

```tsx
// ✅ CORRETO - Breakpoints padrão
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* ... */}
</div>
```

**Breakpoints:**
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 📊 RESUMO EXECUTIVO

### Regra 1: Cores de Texto
**Neutral-700 é a base. Use --text-body em 80% dos textos.**

### Regra 2: Tokens Semânticos
**Use --text-heading, --text-body, --text-label, --text-muted.**  
**NÃO use --text-primary/secondary/tertiary.**

### Regra 3: Border Radius
**4px em tudo. Exceções raras e justificadas por escrito.**

### Regra 4: Tipografia
**NUNCA use classes Tailwind (text-xl, font-bold, etc).**  
**globals.css define tudo automaticamente.**

### Regra 5: Propagação
**Mudanças em tokens CSS propagam automaticamente.**  
**Não quebre com valores inline.**

### Regra 6: EMOJIS PROIBIDOS
**NUNCA use emojis em código, componentes ou documentação.**  
**Design System é profissional e minimalista.**

### Regra 7: CORES DO SISTEMA
**Use APENAS cores definidas no globals.css.**  
**Cores arbitrárias (green-600, blue-500, etc) são PROIBIDAS.**

---

## 🎯 CHECKLIST DE VALIDAÇÃO

Antes de fazer commit, valide:

- [ ] **Tipografia:** Nenhuma classe Tailwind de font-size/weight/line-height?
- [ ] **Cores de Texto:** Usando tokens semânticos (--text-body, não --text-primary)?
- [ ] **Border Radius:** Usando 4px (rounded-sm) ou exceção justificada?
- [ ] **Headings:** SEM cores inline (deixar hierarquia automática)?
- [ ] **Tokens:** Usando novos tokens, não legacy?
- [ ] **Propagação:** Valores vêm de CSS vars, não inline?
- [ ] **Documentação:** Exceções documentadas no código?
- [ ] **EMOJIS:** ZERO emojis no código? (REGRA DE OURO)
- [ ] **CORES:** APENAS cores do sistema globals.css? (REGRA DE OURO)

---

## 📚 DOCUMENTOS DE REFERÊNCIA

### Implementações Completas

1. **`/TYPOGRAPHY_COLOR_IMPLEMENTATION_LOG.md`**
   - Log completo da hierarquia de cores
   - 4 fases de implementação
   - Validações e correções

2. **`/TOKENS_PAGE_UPDATE_LOG.md`**
   - Atualização da página de Tokens
   - 8 tokens documentados
   - Migração de legacy

3. **`/RADIUS_4PX_STANDARD_LOG.md`**
   - Estabelecimento de 4px como padrão
   - Exceções justificadas
   - Processo de aprovação

### Páginas Atualizadas

1. **`/foundation/TypographyPage.tsx`**
   - Hierarquia completa de cores
   - Exemplos de uso
   - Guia de implementação

2. **`/foundation/TokensPage.tsx`**
   - Todos os tokens documentados
   - Tokens de texto em destaque
   - Avisos de deprecação

3. **`/foundation/ColorsPage.tsx`**
   - Paleta Neutral atualizada
   - Escala de cinzas
   - Uso semântico

4. **`/foundation/RadiusPage.tsx`**
   - 4px como padrão absoluto
   - Exceções justificadas
   - Regra de ouro

5. **`/styles/globals.css`**
   - Tokens CSS centralizados
   - Hierarquia de tipografia
   - Classes automáticas

---

## 🚀 PRÓXIMAS AÇÕES

### Curto Prazo
- [ ] Auditar todos os componentes existentes
- [ ] Substituir tokens legacy por novos
- [ ] Validar border-radius (4px padrão)
- [ ] Remover classes Tailwind de tipografia

### Médio Prazo
- [ ] Criar linter para validar regras
- [ ] Automatizar checklist de PR
- [ ] Treinar equipe nas novas regras
- [ ] Criar guia visual de quick reference

### Longo Prazo
- [ ] Estabelecer processo de governança
- [ ] Criar sistema de aprovação de exceções
- [ ] Desenvolver plugin Figma com tokens
- [ ] Documentar casos de uso reais

---

## 💬 COMUNICAÇÃO COM A EQUIPE

### Mensagem Chave

**"Simplicidade é nossa força."**

Não criamos múltiplas opções para cada decisão de design.  
Criamos **UMA regra clara** que funciona em 90% dos casos.

- **Cores de Texto:** Neutral-700 é a base
- **Tokens:** 8 tokens semânticos, não 3 legacy
- **Radius:** 4px em tudo, exceções raras
- **Tipografia:** globals.css define, não Tailwind

### Quando em Dúvida

```
if (dúvida sobre cor de texto) {
  use → --text-body
}

if (dúvida sobre border radius) {
  use → 4px (rounded-sm)
}

if (dúvida sobre tipografia) {
  use → hierarquia automática (sem classes)
}

// Exceções exigem justificativa escrita.
```

---

## 🚫 REGRAS DE OURO ABSOLUTAS

### REGRA 1: EMOJIS PROIBIDOS

**ZERO TOLERÂNCIA para emojis no código.**

```tsx
// ❌ PROIBIDO
<h1>⭐ Título</h1>
<span>🎯 Meta</span>
<div>✅ Aprovado</div>

// ✅ CORRETO
<h1>Título</h1>
<span>Meta</span>
<div>Aprovado</div>
```

**Motivo:**
- Design System profissional
- Estética minimalista
- Emojis não são acessíveis
- Problemas de rendering cross-platform

**Substitutos:**
- Use ícones do `lucide-react`
- Use badges com cores do sistema
- Use indicadores visuais (dots, rings)

---

### REGRA 2: CORES DO SISTEMA

**Use APENAS cores definidas em `globals.css`.**

#### ✅ CORES PERMITIDAS

**Paleta QUARKS Orange:**
```css
--quarks-orange-50 a --quarks-orange-900
```

**Paleta Neutral (Cinzas):**
```css
--quarks-neutral-50 a --quarks-neutral-900
```

**Error (apenas para validações):**
```css
--quarks-error-50
--quarks-error-500
--quarks-error-700
```

**Tokens Semânticos:**
```css
/* Backgrounds */
--background-primary
--background-secondary
--background-tertiary
--background-inverse
--background-overlay

/* Texto */
--text-heading
--text-emphasis
--text-body
--text-subheading
--text-label
--text-caption
--text-muted
--text-placeholder
--text-disabled
--text-link
--text-link-hover
--text-error
--text-inverse
--text-on-primary
--text-on-error
--text-on-dark

/* Ações */
--action-primary
--action-primary-hover
--action-primary-active
--action-secondary
--action-secondary-hover

/* Borders */
--border-default
--border-subtle
--border-strong
--border-inverse

/* Estados */
--state-hover
--state-active
--state-focus
--state-disabled
```

#### ❌ CORES PROIBIDAS

```tsx
// ❌ PROIBIDO - Cores do Tailwind
className="text-[hsl(var(--action-primary))]"
className="bg-blue-500"
className="border-red-400"
className="text-amber-700"

// ❌ PROIBIDO - Cores arbitrárias
style={{ color: '#00FF00' }}
style={{ backgroundColor: 'rgb(255, 0, 0)' }}
className="text-[#4A90E2]"

// ❌ PROIBIDO - Cores inline
<div style={{ color: 'green' }}>Aprovado</div>
<span className="text-blue-600">Link</span>
```

#### ✅ CORRETO

```tsx
// ✅ Tokens semânticos
className="text-[hsl(var(--text-body))]"
className="bg-[hsl(var(--action-primary))]"
className="border-[hsl(var(--border-default))]"

// ✅ Tokens de paleta
className="text-[hsl(var(--quarks-orange-500))]"
className="bg-[hsl(var(--quarks-neutral-100))]"

// ✅ Error apenas para validações
className="text-[hsl(var(--text-error))]"
className="border-[hsl(var(--quarks-error-500))]"
```

**Processo para Novas Cores:**

Se você REALMENTE precisa de uma cor nova:

1. **Justifique por escrito** (caso de uso real)
2. **Proponha ao Design System Team**
3. **Adicione ao `globals.css` como token**
4. **Documente na página de Cores**
5. **Use o token, não a cor direta**

**NUNCA adicione cores ad-hoc no código.**

---

## ✅ APROVAÇÃO E VIGÊNCIA

**Este documento define as regras oficiais do Design System "Engenharia Humana".**

**Status:** ✅ APROVADO  
**Data de Vigência:** 27/10/2025  
**Última Atualização:** 27/10/2025 (Regras de Ouro adicionadas)  
**Revisão:** Anual ou mediante necessidade  
**Autoridade:** Design System Team - QUARKS +Energia

---

## 📝 HISTÓRICO DE MUDANÇAS

### v1.1 - 27/10/2025 (REGRAS DE OURO)
- ✅ REGRA DE OURO 1: Emojis PROIBIDOS em todo o código
- ✅ REGRA DE OURO 2: Apenas cores do sistema (globals.css)
- ✅ Checklist atualizado com validações obrigatórias
- ✅ Processo para adição de novas cores
- ✅ Lista completa de cores permitidas/proibidas

### v1.0 - 27/10/2025
- ✅ Estabelecimento de Neutral-700 como base
- ✅ Criação de 8 tokens semânticos de texto
- ✅ Definição de 4px como padrão de radius
- ✅ Regras de implementação e validação
- ✅ Processo de aprovação de exceções

---

*Criado com ❤️ pelo Design System Team - QUARKS +Energia*  
**Documento Oficial de Regras**  
**Última atualização:** 27/10/2025
