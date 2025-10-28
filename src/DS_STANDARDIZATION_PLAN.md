# Plano de Padronização do Design System
## Engenharia Humana - QUARKS +Energia

**Última atualização:** 27/10/2025  
**Status:** Em Andamento

---

## 📋 Contexto e Objetivos

### Filosofia
O Design System "Engenharia Humana" segue uma metodologia de **configuração centralizada** onde cada mudança em tokens centrais se propaga automaticamente para todos os componentes. Esta abordagem garante:
- ✅ Consistência visual em toda a aplicação
- ✅ Manutenção simplificada
- ✅ Escalabilidade
- ✅ Referência clara para copy/paste no Figma

### Inspirações
- **Material Design 3** (Google)
- **Banco Inter Design System**
- **Carbon Design System** (IBM)
- **Polaris** (Shopify)

---

## 🎯 Mudanças Estratégicas em Curso

### 1. Padronização de Border-Radius
**Decisão:** Unificar todos os containers similares em `rounded-lg` (8px)

**Racional:**
- Simplifica decisões de design
- Reduz variações desnecessárias
- Melhora consistência visual
- Facilita manutenção futura

**Mapeamento:**
```
rounded-xl  (12px) → rounded-lg (8px)
rounded-2xl (16px) → rounded-lg (8px)
rounded-3xl (24px) → rounded-lg (8px)
```

**Exceções:**
- `rounded-full` (círculos perfeitos) → **mantém**
- `rounded-md` (6px - elementos menores) → **mantém**
- `rounded` (4px - elementos mínimos) → **mantém**

---

### 2. Substituição de Emojis por Ícones Lucide
**Decisão:** Eliminar emojis em favor de ícones Lucide React

**Racional:**
- Consistência visual cross-platform
- Melhor alinhamento e espaçamento
- Controle de cor e tamanho
- Acessibilidade (screen readers)
- Profissionalismo

**Mapeamento Comum:**
```
✅ → <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
❌ → <XCircle className="w-5 h-5 text-red-600" />
⚠️ → <AlertTriangle className="w-5 h-5 text-yellow-600" />
ℹ️ → <Info className="w-5 h-5 text-blue-600" />
🎉 → <Sparkles className="w-5 h-5 text-[hsl(var(--action-primary))]" />
⚡ → <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />
🚀 → <Rocket className="w-5 h-5 text-[hsl(var(--action-primary))]" />
💡 → <Lightbulb className="w-5 h-5 text-[hsl(var(--action-primary))]" />
🔒 → <Lock className="w-5 h-5" />
📱 → <Smartphone className="w-5 h-5" />
💻 → <Monitor className="w-5 h-5" />
```

**Exceções:**
- Telas de chatbot (mantém emojis para humanização)

---

## ✅ Progresso Atual

### Arquivos COMPLETOS (Border-radius + Emojis)

#### `/foundation/`
- ✅ `ColorsPage.tsx` - Padronizado
- ✅ `ElevationPage.tsx` - Padronizado
- ✅ `IconsPage.tsx` - Padronizado
- ✅ `RadiusPage.tsx` - Padronizado
- ✅ `SpacingPage.tsx` - Padronizado
- ✅ `TokensPage.tsx` - Padronizado
- ✅ `TypographyPage.tsx` - Padronizado
- ✅ `ResponsivePage.tsx` - **NOVO** (criado já padronizado)
- ⚠️ `HomePage.tsx` - Revisar

#### `/shared/`
- ✅ `DosDonts.tsx` - Padronizado

#### `/components-docs/`
- ✅ `ButtonPage.tsx` - Emojis substituídos
- ✅ `InputPage.tsx` - Emojis substituídos
- ✅ `DialogPage.tsx` - Emojis substituídos (incluindo 🎉 e ⚡)
- ⚠️ `CardPage.tsx` - Pendente
- ⚠️ `BadgePage.tsx` - Pendente
- ⚠️ `AlertPage.tsx` - Pendente
- ⚠️ `ToastPage.tsx` - Pendente
- ⚠️ Demais 18+ arquivos - Pendente

---

## 📝 Arquivos PENDENTES

### Prioridade ALTA (Componentes Base) - 14 arquivos
```
/components-docs/
  ├── CardPage.tsx              ← 2 emojis, 11 rounded-xl/2xl
  ├── BadgePage.tsx             ← 2 emojis, 14 rounded-xl/2xl
  ├── AlertPage.tsx             ← 2 emojis, 11 rounded-xl/2xl
  ├── ToastPage.tsx             ← 2 emojis, rounded-xl/2xl
  ├── CheckboxPage.tsx          ← 2 emojis, rounded-xl/2xl
  ├── RadioPage.tsx             ← 2 emojis, rounded-xl/2xl
  ├── SwitchPage.tsx            ← 2 emojis, rounded-xl/2xl
  ├── SelectPage.tsx            ← 2 emojis, rounded-xl/2xl
  ├── SliderPage.tsx            ← 2 emojis, rounded-xl/2xl
  ├── TabsPage.tsx              ← 2 emojis, rounded-xl/2xl
  ├── AccordionPage.tsx         ← 2 emojis, rounded-xl/2xl
  ├── TooltipPage.tsx           ← 2 emojis, rounded-xl/2xl
  ├── DropdownPage.tsx          ← Verificar
  └── TablePage.tsx             ← Verificar
```

### Prioridade MÉDIA (Componentes Avançados) - 9 arquivos
```
/components-docs/
  ├── TextareaPage.tsx          ← 2 emojis, rounded-xl/2xl
  ├── AvatarPage.tsx            ← Verificar
  ├── PaginationPage.tsx        ← Verificar
  ├── BreadcrumbPage.tsx        ← Verificar
  ├── SkeletonPage.tsx          ← Verificar
  ├── StepperPage.tsx           ← Verificar
  ├── FileUploadPage.tsx        ← 2 emojis, rounded-xl/2xl
  ├── ProgressBarPage.tsx       ← 2 emojis, rounded-xl/2xl
  └── WidgetPage.tsx            ← 2 emojis, rounded-xl/2xl
```

### Prioridade BAIXA (Patterns e Specimens) - 9 arquivos
```
/patterns/
  ├── PatternsFormsPage.tsx         ← 1 emoji (✅), rounded-xl/2xl
  ├── PatternsNavigationPage.tsx    ← 1 emoji (✅), rounded-xl/2xl
  ├── PatternsDataDisplayPage.tsx   ← 1 emoji (✅), rounded-xl/2xl
  ├── PatternsDashboardPage.tsx     ← 1 emoji (✅), rounded-xl/2xl
  └── PatternsEcommercePage.tsx     ← 1 emoji (✅), rounded-xl/2xl

/specimens/
  ├── LandingPageSpecimen.tsx       ← Verificar
  ├── DashboardSpecimen.tsx         ← Verificar
  ├── PortalClienteSpecimen.tsx     ← Verificar
  └── CalculadoraSpecimen.tsx       ← EXCEÇÃO: mantém emojis (chatbot)
```

### Revisão Final - 4 arquivos
```
/foundation/
  └── HomePage.tsx                  ← 1 rounded-3xl encontrado

/shared/
  ├── DocumentationBlock.tsx        ← Verificar
  ├── ExampleBlock.tsx              ← Verificar
  └── CodeSnippet.tsx               ← Verificar
```

---

## 📈 Estatísticas Encontradas

### Análise de Código Realizada
- **Arquivos verificados:** 40+ arquivos .tsx
- **rounded-xl/2xl/3xl encontrados:** 105+ ocorrências em 11 arquivos
- **Emojis ✅❌ encontrados:** 37 ocorrências em 21 arquivos
- **Foundation já padronizado:** 7/8 arquivos (87.5%)
- **Components-docs pendentes:** 25/26 arquivos (~96%)

### Distribuição de Mudanças
```
Tipo de Mudança         | Ocorrências | Arquivos Afetados
------------------------|-------------|-------------------
rounded-xl → rounded-lg |     ~40     |        11
rounded-2xl → rounded-lg|     ~55     |        11
rounded-3xl → rounded-lg|     ~10     |         2
✅ emoji → CheckCircle2 |     ~19     |        21
❌ emoji → XCircle      |     ~18     |        21
------------------------|-------------|-------------------
TOTAL                   |    ~142     |        32
```

---

## 🔍 Metodologia de Execução

### Passo 1: Análise
Para cada arquivo:
1. Abrir arquivo com `view_tool`
2. Identificar ocorrências de:
   - `rounded-xl`, `rounded-2xl`, `rounded-3xl`
   - Emojis (✅, ❌, 🎉, ⚡, etc.)
3. Verificar imports necessários do Lucide

### Passo 2: Atualização de Imports
```tsx
// Adicionar imports necessários
import { CheckCircle2, XCircle, AlertTriangle, Info, Sparkles, Zap } from 'lucide-react';
```

### Passo 3: Substituição de Border-radius
```tsx
// ANTES
<div className="bg-white rounded-xl p-6">

// DEPOIS
<div className="bg-white rounded-lg p-6">
```

### Passo 4: Substituição de Emojis
```tsx
// ANTES
<span className="text-2xl">✅</span>

// DEPOIS
<CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
```

### Passo 5: Validação
- Build sem erros
- Verificar visualmente se layout não quebrou
- Confirmar consistência de ícones

---

## 📊 Métricas de Padronização

### Border-radius
- **Meta:** 100% dos containers em rounded-lg
- **Atual:** ~30% completo (8/28 arquivos de componentes)
- **Próxima milestone:** 50% (14 arquivos)

### Emojis → Ícones
- **Meta:** 0 emojis fora de chatbots
- **Atual:** ~15% completo (3/20 arquivos críticos)
- **Próxima milestone:** 50% (10 arquivos)

---

## 🎨 Novas Adições ao DS

### Responsividade & Mobile
**Arquivo:** `/foundation/ResponsivePage.tsx`  
**Status:** ✅ Completo

**Conteúdo:**
- Filosofia Mobile-First
- Breakpoints (base, sm, md, lg, xl, 2xl)
- Grid Responsivo
- Touch Targets (44×44px mínimo)
- Navegação Mobile (Drawer, Bottom Nav)
- Tipografia Responsiva
- Tabelas Responsivas
- Imagens Responsivas
- Boas Práticas + Checklist

**Referências:**
- Material Design 3 (Google)
- Apple Human Interface Guidelines
- WCAG 2.5.5 (Touch Target Size)

---

## 🚀 Cronograma de Execução

### 🟢 Sessão Atual (27/10/2025 - Tarde)
1. ✅ Criar /DS_STANDARDIZATION_PLAN.md
2. ✅ Atualizar /DS_PROJECT_RULES.md
3. ✅ Análise completa de arquivos (file_search)
4. ✅ Mapeamento de 105+ rounded e 37+ emojis
5. 🔄 **PRÓXIMO:** Processar prioridade ALTA (14 arquivos)

#### Ordem de Execução - ALTA
```
[1] CardPage.tsx              → 2 emojis + 11 rounded
[2] BadgePage.tsx             → 2 emojis + 14 rounded
[3] AlertPage.tsx             → 2 emojis + 11 rounded
[4] CheckboxPage.tsx          → 2 emojis + rounded
[5] RadioPage.tsx             → 2 emojis + rounded
[6] SwitchPage.tsx            → 2 emojis + rounded
[7] SelectPage.tsx            → 2 emojis + rounded
[8] SliderPage.tsx            → 2 emojis + rounded
[9] TabsPage.tsx              → 2 emojis + rounded
[10] AccordionPage.tsx        → 2 emojis + rounded
[11] TooltipPage.tsx          → 2 emojis + rounded
[12] ToastPage.tsx            → 2 emojis + rounded
[13] DropdownPage.tsx         → Verificar
[14] TablePage.tsx            → Verificar
```

### 🟡 Próxima Sessão
6. Processar prioridade MÉDIA (9 arquivos)
7. Processar prioridade BAIXA (9 arquivos)
8. Revisão Final (4 arquivos)

### 🔵 Sessão Final
9. Validar build completo
10. Teste visual de todos os componentes
11. Atualizar DS_IMPLEMENTATION_SUMMARY.md
12. Marcar projeto como "Padronizado v1.0"

---

## 📚 Referências Cruzadas

- **Tokens:** `/foundation/TokensPage.tsx`
- **Cores:** `/foundation/ColorsPage.tsx`
- **Ícones:** `/foundation/IconsPage.tsx`
- **Arredondamentos:** `/foundation/RadiusPage.tsx`
- **Responsividade:** `/foundation/ResponsivePage.tsx`
- **Config Central:** `/config/components.config.ts`
- **Regras do Projeto:** `/DS_PROJECT_RULES.md`

---

## ✏️ Log de Mudanças

### 27/10/2025 - Sessão Atual
- ✅ Criado ResponsivePage.tsx com documentação completa
- ✅ Padronizado ButtonPage.tsx (emojis)
- ✅ Padronizado InputPage.tsx (emojis)
- ✅ Padronizado DialogPage.tsx (emojis + 🎉⚡)
- ✅ Adicionado ResponsivePage na navegação
- ✅ Corrigido erro de build (caractere `<` não escapado)
- 📝 Criado este documento de planejamento

### Sessões Anteriores
- ✅ Padronizado 7 arquivos foundation/
- ✅ Padronizado DosDonts.tsx
- ✅ Definido padrão rounded-lg global
- ✅ Iniciado substituição de emojis

---

## 🎯 Definição de Sucesso

O Design System estará **padronizado** quando:

✅ Todos os containers usam rounded-lg (exceto exceções documentadas)  
✅ Zero emojis em componentes (exceto chatbots)  
✅ 100% dos componentes seguem tokens centrais  
✅ Build sem warnings ou erros  
✅ Documentação reflete implementação real  
✅ Copy/paste do Figma funciona sem ajustes

---

**Mantido por:** AI Assistant  
**Projeto:** Engenharia Humana Design System  
**Cliente:** QUARKS +Energia  
**Framework:** React + Tailwind CSS + shadcn/ui
