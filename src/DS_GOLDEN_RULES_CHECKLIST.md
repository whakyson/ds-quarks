# CHECKLIST REGRAS DE OURO - Design System Engenharia Humana

**QUARKS +Energia** | Última atualização: 27/10/2025

---

## PRÉ-COMMIT CHECKLIST

Antes de fazer commit, SEMPRE valide:

```
[ ] REGRA 1: ZERO emojis no código?
[ ] REGRA 2: APENAS cores do globals.css?
[ ] REGRA 3: 4px como radius padrão?
[ ] REGRA 4: Tokens novos (não legacy)?
[ ] REGRA 5: Sem classes Tailwind de tipografia?
[ ] REGRA 6: Valores vêm de CSS vars?
[ ] REGRA 7: Exceções documentadas com comentário?
```

---

## REGRA 1: EMOJIS PROIBIDOS

### ❌ NUNCA USE

```tsx
<h1>⭐ Título</h1>
<span>✅ Aprovado</span>
<div>💡 Dica</div>
```

### ✅ USE

```tsx
<h1>Título</h1>
<span>Aprovado</span>
<div>Dica:</div>

// OU ícones Lucide:
import { Star, Check, Lightbulb } from 'lucide-react';
<Star className="w-4 h-4" />
```

---

## REGRA 2: CORES DO SISTEMA

### ❌ PROIBIDO

```tsx
className="text-[hsl(var(--action-primary))]"
className="bg-blue-500"
className="border-red-400"
className="text-amber-700"
```

### ✅ PERMITIDO

```tsx
// Orange (primária)
className="text-[hsl(var(--quarks-orange-500))]"
className="bg-[hsl(var(--quarks-orange-50))]"

// Neutral (cinzas)
className="text-[hsl(var(--quarks-neutral-700))]"
className="bg-[hsl(var(--quarks-neutral-100))]"

// Error (validações)
className="text-[hsl(var(--text-error))]"
className="border-[hsl(var(--quarks-error-500))]"

// Tokens semânticos
className="text-[hsl(var(--text-body))]"
className="bg-[hsl(var(--action-primary))]"
```

---

## REGRA 3: RADIUS 4PX

### ✅ PADRÃO (90%)

```tsx
className="rounded-sm"  // 4px - USE SEMPRE
```

### ⚠️ EXCEÇÕES (10%)

```tsx
className="rounded-full"  // Avatares circulares
className="rounded-3xl"   // Landing hero (com comentário)
```

---

## REGRA 4: TOKENS SEMÂNTICOS

### ❌ DEPRECADOS

```css
--text-primary    /* NÃO USE */
--text-secondary  /* NÃO USE */
--text-tertiary   /* NÃO USE */
```

### ✅ USE

```css
--text-heading     /* H1 */
--text-body        /* Parágrafos */
--text-label       /* Labels/UI */
--text-muted       /* Desenfatizado */
```

---

## REGRA 5: HIERARQUIA TIPOGRÁFICA

### ❌ NUNCA

```tsx
<h1 className="text-4xl font-bold">Título</h1>
<p className="text-base leading-relaxed">Texto</p>
```

### ✅ SEMPRE

```tsx
<h1>Título</h1>  // globals.css define tudo
<p>Texto</p>     // automático
```

---

## SUBSTITUIÇÕES RÁPIDAS

### Emojis → Alternativas

| ❌ Emoji | ✅ Substituto |
|---------|---------------|
| ⭐ | Badge "PADRÃO" ou texto |
| ✅ | `<CheckCircle2 />` |
| ❌ | `<XCircle />` |
| 💡 | "Dica:" ou `<Lightbulb />` |
| ⚠️ | "Atenção:" ou `<AlertTriangle />` |
| 🏆 | "Regra de Ouro" |

### Cores → Tokens

| ❌ Proibido | ✅ Use |
|------------|--------|
| `text-[hsl(var(--action-primary))]` | `text-[hsl(var(--action-primary))]` |
| `text-red-600` | `text-[hsl(var(--text-error))]` |
| `text-blue-600` | `text-[hsl(var(--quarks-neutral-600))]` |
| `text-amber-700` | `text-[hsl(var(--quarks-orange-700))]` |
| `bg-[hsl(var(--background-secondary))]` | `bg-[hsl(var(--quarks-orange-50))]` |
| `bg-red-50` | `bg-[hsl(var(--quarks-error-50))]` |
| `border-red-500` | `border-[hsl(var(--quarks-error-500))]` |

---

## CORES PERMITIDAS (COMPLETO)

### Paletas

```css
/* Orange (Primária) */
--quarks-orange-50 até --quarks-orange-900

/* Neutral (Cinzas) */
--quarks-neutral-50 até --quarks-neutral-900

/* Error (Apenas validações) */
--quarks-error-50
--quarks-error-500
--quarks-error-700
```

### Tokens Semânticos

```css
/* Background */
--background-primary
--background-secondary
--background-tertiary

/* Texto */
--text-heading
--text-body
--text-label
--text-muted
--text-error

/* Ações */
--action-primary
--action-primary-hover

/* Bordas */
--border-default
--border-subtle
```

---

## PROCESSO DE EXCEÇÃO

**Se você PRECISA de uma exceção:**

1. Justifique por escrito no código
2. Abra issue no repositório
3. Aguarde aprovação DS Team
4. Documente com comentário

```tsx
// Exceção aprovada: Landing page hero
// Justificativa: Criar impacto visual diferenciado
// Aprovado por: DS Team - 27/10/2025
<div className="rounded-3xl">...</div>
```

---

## BUSCA RÁPIDA DE VIOLAÇÕES

```bash
# Emojis
grep -r "[⭐✅❌🎯🏆💡]" --include="*.tsx" .

# Cores não-sistema
grep -rE "text-(red|green|blue)-[0-9]+" --include="*.tsx" .

# Tokens legacy
grep -r "text-primary" --include="*.tsx" .

# Radius não-padrão
grep -rE "rounded-(lg|xl|2xl)" --include="*.tsx" .
```

---

## QUANDO EM DÚVIDA

```
if (dúvida sobre cor de texto) {
  use → text-[hsl(var(--text-body))]
}

if (dúvida sobre border radius) {
  use → rounded-sm (4px)
}

if (dúvida sobre tipografia) {
  use → hierarquia automática (sem classes)
}

if (emoji) {
  NUNCA → use ícone Lucide ou texto
}
```

---

## DOCUMENTOS RELACIONADOS

- **Regras completas:** `/DS_CHAT_RULES_MASTER.md`
- **Resumo executivo:** `/DS_GOLDEN_RULES_SUMMARY.md`
- **Auditoria:** `/DS_GOLDEN_RULES_AUDIT_LOG.md`
- **Execução:** `/DS_GOLDEN_RULES_EXECUTION.md`
- **Cores do sistema:** `/styles/globals.css`

---

**Conformidade: Obrigatória para todos os desenvolvedores**  
Design System "Engenharia Humana" - QUARKS +Energia
