# 🔍 LOG DE AUDITORIA - REGRAS DE OURO

**Design System:** Engenharia Humana - QUARKS +Energia  
**Data:** 27/10/2025  
**Status:** EM EXECUÇÃO

---

## 🎯 REGRAS DE OURO IMPLEMENTADAS

### REGRA 1: EMOJIS PROIBIDOS
**Status:** Identificadas 200+ violações  
**Ação:** Remoção completa em progresso

### REGRA 2: CORES APENAS DO SISTEMA
**Status:** Identificadas 80+ violações  
**Ação:** Substituição por tokens do sistema

---

## 📊 VIOLAÇÕES IDENTIFICADAS

### 1. EMOJIS (PROIBIDOS - ZERO TOLERÂNCIA)

**Arquivos com emojis:**
- `/foundation/RadiusPage.tsx` - 25+ ocorrências
- `/foundation/TokensPage.tsx` - 5 ocorrências
- `/foundation/ColorsPage.tsx` - 4 ocorrências
- `/components/DSConfigManager.tsx` - 1 ocorrência
- `/components/DSPageEditor.tsx` - 1 ocorrência

**Total:** 36+ emojis identificados

---

### 2. CORES NÃO-SISTEMA (PROIBIDAS)

**Cores Tailwind (green, blue, red, amber, yellow):**

#### Componentes de Design System
```
/components/DesignSystemWidget.tsx
- text-[hsl(var(--action-primary))], bg-[hsl(var(--background-secondary))]
- text-red-600, bg-red-50

/components/DesignSystemBadge.tsx
- bg-[hsl(var(--background-secondary))], text-[hsl(var(--text-emphasis))], border-[hsl(var(--border-default))]
- bg-red-100, text-red-700, border-red-200
- bg-blue-100, text-blue-700, border-blue-200
- bg-yellow-100, text-yellow-700, border-yellow-200

/components/DesignSystemInput.tsx
- text-red-500, border-red-500, text-red-600

/components/DesignSystemProgressBar.tsx
- bg-[hsl(var(--background-secondary))]0

/components/DesignSystemCheckbox.tsx
- border-red-500, text-red-600

/components/DesignSystemRadio.tsx
- border-red-500, text-red-600

/components/DesignSystemSelect.tsx
- text-red-500, border-red-500, text-red-600

/components/DesignSystemDialog.tsx
- bg-red-600, hover:bg-red-700

/components/DesignSystemAlert.tsx
- bg-blue-50, border-blue-200, text-blue-900, text-blue-600
- bg-[hsl(var(--background-secondary))], border-[hsl(var(--border-default))], text-[hsl(var(--text-heading))], text-[hsl(var(--action-primary))]
- bg-red-50, border-red-200, text-red-900, text-red-600

/components/DesignSystemTextarea.tsx
- text-red-500, border-red-500, text-red-600
```

#### Páginas de Foundation
```
/foundation/TokensPage.tsx
- text-amber-700

/foundation/ColorsPage.tsx
- text-[hsl(var(--action-primary))] (usado em exemplo de check)
```

#### Páginas de Guidelines
```
/foundation/RadiusPage.tsx
- bg-[hsl(var(--background-secondary))], border-[hsl(var(--border-default))], text-[hsl(var(--action-primary))], text-[hsl(var(--text-heading))], text-[hsl(var(--text-emphasis))]
- bg-red-50, border-red-200, text-red-600, text-red-900, text-red-800
- bg-amber-50, border-amber-200, text-amber-900, text-amber-800
```

**Total:** 80+ violações de cores não-sistema

---

## 🔧 MAPEAMENTO DE CORES

### SUBSTITUIÇÕES OBRIGATÓRIAS

#### Verde (Success/Aprovado)
```css
/* ❌ PROIBIDO */
text-[hsl(var(--action-primary))]
bg-[hsl(var(--background-secondary))]
border-[hsl(var(--border-default))]

/* ✅ SUBSTITUIR POR */
text-[hsl(var(--action-primary))]          /* ou criar --state-success */
bg-[hsl(var(--quarks-orange-50))]
border-[hsl(var(--quarks-orange-300))]
```

#### Vermelho (Error/Danger)
```css
/* ❌ PROIBIDO */
text-red-600
bg-red-50
border-red-500

/* ✅ SUBSTITUIR POR */
text-[hsl(var(--text-error))]              /* Neutral 700 */
bg-[hsl(var(--quarks-error-50))]
border-[hsl(var(--quarks-error-500))]
```

#### Azul (Info)
```css
/* ❌ PROIBIDO */
text-blue-600
bg-blue-50
border-blue-200

/* ✅ SUBSTITUIR POR */
text-[hsl(var(--quarks-neutral-600))]
bg-[hsl(var(--quarks-neutral-100))]
border-[hsl(var(--quarks-neutral-300))]
```

#### Amarelo/Amber (Warning)
```css
/* ❌ PROIBIDO */
text-amber-700
bg-yellow-50
border-yellow-200

/* ✅ SUBSTITUIR POR */
text-[hsl(var(--quarks-orange-700))]
bg-[hsl(var(--quarks-orange-50))]
border-[hsl(var(--quarks-orange-300))]
```

---

## ✅ PLANO DE CORREÇÃO

### Fase 1: Remoção de Emojis (CRÍTICO)

**Arquivos prioritários:**
1. `/foundation/RadiusPage.tsx` - CORRIGIR AGORA
2. `/foundation/TokensPage.tsx` - CORRIGIR AGORA  
3. `/foundation/ColorsPage.tsx` - CORRIGIR AGORA
4. `/components/DSConfigManager.tsx` - CORRIGIR AGORA
5. `/components/DSPageEditor.tsx` - CORRIGIR AGORA

**Substituições:**
- `⭐` → Remover (usar badge ou texto "PADRÃO")
- `✅` → Remover (usar ícone CheckCircle2)
- `❌` → Remover (usar ícone XCircle)
- `💡` → Remover (usar "Dica:" ou ícone Lightbulb)
- `⚠️` → Remover (usar "Atenção:" ou ícone AlertTriangle)

---

### Fase 2: Substituição de Cores (CRÍTICO)

**Componentes prioritários:**
1. `/components/DesignSystemAlert.tsx` - CORRIGIR AGORA
2. `/components/DesignSystemBadge.tsx` - CORRIGIR AGORA
3. `/components/DesignSystemInput.tsx` - CORRIGIR AGORA
4. `/components/DesignSystemWidget.tsx` - CORRIGIR AGORA
5. Demais componentes de formulário

**Estratégia:**
- Criar tokens de estado se necessário (`--state-success`, `--state-warning`)
- Mapear todos os usos de cores não-sistema
- Substituir por tokens do globals.css
- Validar visualmente

---

## 🎨 PROPOSTA DE NOVOS TOKENS (SE NECESSÁRIO)

### Estados de Validação

```css
/* Adicionar ao globals.css SE realmente necessário */

/* Success - Usar Orange como alternativa */
--state-success-bg: 28 100% 97%;     /* orange-50 */
--state-success-border: 28 100% 78%; /* orange-300 */
--state-success-text: 28 90% 40%;    /* orange-700 */

/* Error - Já existem */
--state-error-bg: var(--quarks-error-50);
--state-error-border: var(--quarks-error-500);
--state-error-text: var(--text-error);

/* Warning - Usar Orange */
--state-warning-bg: var(--quarks-orange-50);
--state-warning-border: var(--quarks-orange-300);
--state-warning-text: var(--quarks-orange-700);

/* Info - Usar Neutral */
--state-info-bg: var(--quarks-neutral-100);
--state-info-border: var(--quarks-neutral-300);
--state-info-text: var(--quarks-neutral-700);
```

**DECISÃO:** Vamos tentar usar APENAS Orange e Error antes de adicionar novos tokens.

---

## 📝 EXECUÇÃO DAS CORREÇÕES

### Correção 1: RadiusPage.tsx - Remover TODOS os emojis

**Antes:** 
```tsx
title="⭐ Padrão Absoluto: 4px"
<span>⭐ PADRÃO</span>
'4px (SM) ⭐'
<strong>💡 Dica:</strong>
```

**Depois:**
```tsx
title="Padrão Absoluto: 4px"
<span className="badge">PADRÃO</span>
'4px (SM) PADRÃO'
<strong>Dica:</strong>
```

**Status:** PENDENTE

---

### Correção 2: RadiusPage.tsx - Remover cores green/red/amber

**Antes:**
```tsx
className="bg-[hsl(var(--background-secondary))] border border-[hsl(var(--border-default))]"
className="text-[hsl(var(--text-heading))]"
className="bg-red-50 border border-red-200"
className="text-red-900"
className="bg-amber-50 border border-amber-200"
```

**Depois:**
```tsx
className="bg-[hsl(var(--quarks-orange-50))] border border-[hsl(var(--quarks-orange-300))]"
className="text-[hsl(var(--quarks-orange-900))]"
className="bg-[hsl(var(--quarks-error-50))] border border-[hsl(var(--quarks-error-700))]"
className="text-[hsl(var(--text-error))]"
className="bg-[hsl(var(--quarks-orange-50))] border border-[hsl(var(--quarks-orange-300))]"
```

**Status:** PENDENTE

---

### Correção 3: DesignSystemAlert.tsx - Usar apenas cores do sistema

**Estratégia:**
- Success → Usar Orange ao invés de verde
- Info → Usar Neutral ao invés de azul
- Warning → Usar Orange (já é)
- Error → Usar tokens Error (já existem)

**Status:** PENDENTE

---

### Correção 4: DesignSystemBadge.tsx - Usar apenas cores do sistema

**Estratégia:**
- success → Orange-based
- info → Neutral-based
- warning → Orange-based (já é)
- error → Error-based (já existe)

**Status:** PENDENTE

---

### Correção 5: Componentes de formulário - Usar --text-error

**Arquivos:**
- DesignSystemInput.tsx
- DesignSystemTextarea.tsx
- DesignSystemSelect.tsx
- DesignSystemCheckbox.tsx
- DesignSystemRadio.tsx

**Substituir:**
- `text-red-500` → `text-[hsl(var(--text-error))]`
- `border-red-500` → `border-[hsl(var(--quarks-error-500))]`
- `text-red-600` → `text-[hsl(var(--text-error))]`

**Status:** PENDENTE

---

## 📊 MÉTRICAS ESPERADAS

### Antes
- Emojis: 36+
- Cores não-sistema: 80+
- Conformidade: 40%

### Depois (META)
- Emojis: 0 (ZERO)
- Cores não-sistema: 0 (ZERO)
- Conformidade: 100%

---

## ⚠️ DECISÕES ESTRATÉGICAS

### Decisão 1: Não adicionar cores success/info/warning

**Motivo:** Design System minimalista  
**Solução:** Usar Orange para success/warning, Neutral para info  
**Benefício:** Mantém paleta minimalista com 3 cores apenas

### Decisão 2: Remover TODOS os emojis sem exceção

**Motivo:** Profissionalismo e acessibilidade  
**Solução:** Usar badges, ícones Lucide, ou texto simples  
**Benefício:** Design limpo, acessível, multiplataforma

### Decisão 3: Border Radius mantém exceções documentadas

**Motivo:** Landing pages e avatares precisam  
**Solução:** Manter `rounded-full` e `rounded-3xl` com justificativa  
**Benefício:** Flexibilidade controlada

---

## 🚀 PRÓXIMOS PASSOS

1. [ ] Executar correção de RadiusPage.tsx (emojis + cores)
2. [ ] Executar correção de TokensPage.tsx (emojis)
3. [ ] Executar correção de ColorsPage.tsx (emojis)
4. [ ] Executar correção de DesignSystemAlert.tsx (cores)
5. [ ] Executar correção de DesignSystemBadge.tsx (cores)
6. [ ] Executar correção em massa dos componentes de formulário
7. [ ] Validar visualmente todas as páginas
8. [ ] Atualizar globals.css se necessário
9. [ ] Documentar mudanças
10. [ ] Commit final

---

## ✅ CONCLUSÃO (PRÉVIA)

A auditoria identificou violações sistemáticas das REGRAS DE OURO:

1. **36+ emojis** violam a regra de profissionalismo
2. **80+ cores** não estão no sistema definido
3. Necessário correção em **20+ arquivos**

**Impacto:** Alto - Mudança fundamental na filosofia do DS  
**Complexidade:** Média - Substituições sistemáticas  
**Benefício:** Máximo - Conformidade total com identidade minimalista

---

*Auditoria em execução - Design System Team - QUARKS +Energia*  
**Data:** 27/10/2025
