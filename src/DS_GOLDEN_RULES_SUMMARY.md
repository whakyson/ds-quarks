# REGRAS DE OURO - DESIGN SYSTEM ENGENHARIA HUMANA

**QUARKS +Energia**  
**Última atualização:** 27/10/2025  
**Status:** OFICIAL E OBRIGATÓRIO

---

## REGRA DE OURO 1: EMOJIS PROIBIDOS

### ZERO emojis no código

```tsx
// ❌ PROIBIDO
<h1>⭐ Título</h1>
<span>✅ Aprovado</span>
<div>💡 Dica</div>

// ✅ CORRETO
<h1>Título</h1>
<span>Aprovado</span>
<div>Dica:</div>

// OU usar ícones Lucide
import { Star, Check, Lightbulb } from 'lucide-react';
<Star className="w-4 h-4" />
```

**Motivo:**
- Profissionalismo
- Acessibilidade
- Renderização cross-platform

---

## REGRA DE OURO 2: CORES APENAS DO SISTEMA

### Use SOMENTE cores definidas em globals.css

#### ✅ CORES PERMITIDAS

**Orange (Primária):**
```
--quarks-orange-50 a --quarks-orange-900
```

**Neutral (Cinzas):**
```
--quarks-neutral-50 a --quarks-neutral-900
```

**Error (Apenas validações):**
```
--quarks-error-50, --quarks-error-500, --quarks-error-700
```

**Tokens Semânticos:**
```
--background-primary/secondary/tertiary
--text-heading/body/label/muted/error
--action-primary/secondary
--border-default/subtle/strong
```

#### ❌ CORES PROIBIDAS

```tsx
// ❌ PROIBIDO - Cores Tailwind
className="text-[hsl(var(--action-primary))]"
className="bg-blue-500"
className="border-red-400"

// ❌ PROIBIDO - Cores arbitrárias
style={{ color: '#00FF00' }}
className="text-[#4A90E2]"

// ✅ CORRETO - Tokens do sistema
className="text-[hsl(var(--text-error))]"
className="bg-[hsl(var(--quarks-orange-50))]"
className="border-[hsl(var(--border-default))]"
```

---

## REGRA DE OURO 3: RADIUS 4PX

### 4px (--radius-sm) é o PADRÃO ABSOLUTO

```tsx
// ✅ PADRÃO (90% dos casos)
className="rounded-sm"  // 4px

// ⚠️ EXCEÇÕES (justificadas)
className="rounded-full"  // Avatares circulares
className="rounded-3xl"   // Landing page hero (com comentário)
```

**Regra:** "Quando em dúvida, use 4px. Sempre."

---

## REGRA DE OURO 4: TOKENS SEMÂNTICOS

### Use novos tokens, NÃO legacy

```css
/* ❌ DEPRECADOS */
--text-primary
--text-secondary
--text-tertiary

/* ✅ USAR */
--text-heading  /* Neutral 800 - H1 */
--text-body     /* Neutral 700 - Parágrafos */
--text-label    /* Neutral 500 - Labels/UI */
--text-muted    /* Neutral 400 - Desenfatizado */
```

---

## REGRA DE OURO 5: HIERARQUIA TIPOGRÁFICA

### NUNCA use classes Tailwind de tipografia

```tsx
// ❌ PROIBIDO
<h1 className="text-4xl font-bold">

// ✅ CORRETO
<h1>Título</h1>  // globals.css define tudo
```

**Motivo:** Sistema automático propaga mudanças globais

---

## REGRA DE OURO 6: PROPAGAÇÃO AUTOMÁTICA

### Valores vêm de CSS vars, não inline

```tsx
// ❌ ERRADO
style={{ color: 'hsl(218 11% 30%)' }}

// ✅ CORRETO
className="text-[hsl(var(--text-body))]"
```

---

## CHECKLIST OBRIGATÓRIO (PRÉ-COMMIT)

- [ ] ZERO emojis no código?
- [ ] APENAS cores do globals.css?
- [ ] 4px como radius padrão?
- [ ] Tokens novos (não legacy)?
- [ ] Sem classes Tailwind de tipografia?
- [ ] Valores vêm de CSS vars?
- [ ] Exceções documentadas com comentário?

---

## PROCESSO DE EXCEÇÕES

**Se você PRECISA de uma exceção:**

1. Justifique por escrito no código
2. Abra issue no repositório
3. Aguarde aprovação do DS Team
4. Documente no código com comentário

```tsx
// Exceção aprovada: Landing page hero section
// Justificativa: Criar impacto visual diferenciado
// Aprovado por: DS Team - 27/10/2025
<div className="rounded-3xl">...</div>
```

---

## AUDITORIA REALIZADA

**Data:** 27/10/2025

**Violações identificadas:**
- 36+ emojis
- 80+ cores não-sistema
- 100+ radius não-padrão
- 150+ tokens legacy

**Status:** Correções em andamento

**Meta:** 100% conformidade

---

## DOCUMENTOS RELACIONADOS

1. `/DS_CHAT_RULES_MASTER.md` - Regras completas
2. `/DS_AUDIT_SCRIPT.md` - Script de auditoria
3. `/DS_GOLDEN_RULES_AUDIT_LOG.md` - Log de correções
4. `/styles/globals.css` - Cores do sistema
5. `/RADIUS_4PX_STANDARD_LOG.md` - Padrão de radius

---

## CONTATO

**Dúvidas sobre as regras:**  
Consulte DS Team - QUARKS +Energia

**Proposta de nova regra:**  
Abra issue com tag `[DS-RULE]`

---

*Documento oficial - Obrigatório para todos os desenvolvedores*  
**Design System "Engenharia Humana" - QUARKS +Energia**
