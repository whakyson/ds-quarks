# 🔍 SCRIPT DE AUDITORIA DO DESIGN SYSTEM

**Design System:** Engenharia Humana - QUARKS +Energia  
**Data:** 27/10/2025  
**Versão:** 1.0

---

## 🎯 OBJETIVO

Auditar TODO o código do Design System para garantir conformidade com as REGRAS DE OURO:

1. ZERO emojis no código
2. APENAS cores do sistema (globals.css)
3. 4px como border-radius padrão
4. Tokens semânticos de texto (não legacy)
5. Hierarquia tipográfica automática

---

## 📋 CHECKLIST DE AUDITORIA

### 1. EMOJIS (PROIBIDOS)

**Procurar por:**
```regex
[⭐✅❌🎯🏆💡🔥⚠️📊📝🚀💬🎨📁📚✨🥇🎉⚙️]
```

**Onde procurar:**
- [ ] Todos os arquivos `.tsx`
- [ ] Todos os arquivos `.ts`
- [ ] Todos os arquivos `.md` (exceto logs)
- [ ] Strings JSX
- [ ] Comentários

**Ação:**
- Remover todos os emojis
- Substituir por texto descritivo ou ícones `lucide-react`

---

### 2. CORES NÃO-SISTEMA (PROIBIDAS)

**Procurar por:**
```regex
text-(red|green|blue|yellow|purple|pink|indigo|cyan|teal|lime|amber|emerald|violet|fuchsia|rose|sky|gray)-\d+
bg-(red|green|blue|yellow|purple|pink|indigo|cyan|teal|lime|amber|emerald|violet|fuchsia|rose|sky|gray)-\d+
border-(red|green|blue|yellow|purple|pink|indigo|cyan|teal|lime|amber|emerald|violet|fuchsia|rose|sky|gray)-\d+
```

**Exceção permitida:**
- `text-[hsl(var(--action-primary))]` e `text-red-600` APENAS em seções de "Do's and Don'ts"
- Deve estar em contexto de exemplo visual

**Ação:**
- Substituir por tokens do sistema
- `green-600` → `--action-primary` ou `--quarks-orange-600`
- `red-600` → `--text-error` ou `--quarks-error-500`
- `blue-*` → `--action-primary`
- `gray-*` → `--quarks-neutral-*`

---

### 3. BORDER RADIUS NÃO-PADRÃO

**Procurar por:**
```regex
rounded-(md|lg|xl|2xl|3xl|full)
```

**Exceções permitidas:**
- `rounded-full` em avatares circulares
- `rounded-2xl` ou `rounded-3xl` em hero sections (deve ter comentário justificando)

**Ação:**
- `rounded-md` → `rounded-sm` (4px)
- `rounded-lg` → `rounded-sm` (4px)
- `rounded-xl` → `rounded-sm` (4px)
- `rounded-2xl` → `rounded-sm` (4px) OU justificar exceção
- `rounded-3xl` → `rounded-sm` (4px) OU justificar exceção
- `rounded-full` → manter APENAS em avatares/FABs

---

### 4. TOKENS LEGACY DE TEXTO

**Procurar por:**
```regex
--text-primary(?!-)|text-\[hsl\(var\(--text-primary\)\)\]
--text-secondary(?!-)|text-\[hsl\(var\(--text-secondary\)\)\]
--text-tertiary|text-\[hsl\(var\(--text-tertiary\)\)\]
```

**Ação:**
- `--text-primary` → `--text-body` (parágrafos) ou `--text-heading` (H1)
- `--text-secondary` → `--text-label` (labels/UI)
- `--text-tertiary` → `--text-muted` (desenfatizado)

---

### 5. CLASSES TAILWIND DE TIPOGRAFIA

**Procurar por:**
```regex
text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)
font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)
leading-(none|tight|snug|normal|relaxed|loose|\d+)
```

**Exceção permitida:**
- Apenas em componentes que REALMENTE precisam sobrescrever hierarquia
- Deve ter comentário explicando por quê

**Ação:**
- Remover classes Tailwind
- Deixar hierarquia automática do `globals.css` funcionar

---

### 6. CORES INLINE (PROIBIDAS)

**Procurar por:**
```regex
style=\{\{.*color:.*\}\}
style=\{\{.*backgroundColor:.*\}\}
style=\{\{.*borderColor:.*\}\}
className="text-\[#[0-9A-Fa-f]{6}\]"
```

**Exceção permitida:**
- `style={{ backgroundColor: 'hsl(...)' }}` com token dinâmico
- Deve usar `hsl(var(--token))`

**Ação:**
- Remover cores inline
- Substituir por tokens CSS
- Mover para classes Tailwind com tokens

---

## 🔍 AUDITORIA POR ARQUIVO

### Foundation Pages

- [ ] `/foundation/HomePage.tsx`
- [ ] `/foundation/ColorsPage.tsx`
- [ ] `/foundation/TypographyPage.tsx`
- [ ] `/foundation/TokensPage.tsx`
- [ ] `/foundation/RadiusPage.tsx`
- [ ] `/foundation/SpacingPage.tsx`
- [ ] `/foundation/ElevationPage.tsx`
- [ ] `/foundation/IconsPage.tsx`
- [ ] `/foundation/ResponsivePage.tsx`

### Guidelines Pages

- [ ] `/guidelines/PrinciplesPage.tsx`
- [ ] `/guidelines/AccessibilityPage.tsx`
- [ ] `/guidelines/WritingPage.tsx`
- [ ] `/guidelines/BestPracticesPage.tsx`

### Components Docs

- [ ] `/components-docs/ButtonPage.tsx`
- [ ] `/components-docs/InputPage.tsx`
- [ ] `/components-docs/CardPage.tsx`
- [ ] `/components-docs/BadgePage.tsx`
- [ ] `/components-docs/AvatarPage.tsx`
- [ ] (todos os 27 componentes...)

### Shared Components

- [ ] `/shared/DocumentationBlock.tsx`
- [ ] `/shared/CodeSnippet.tsx`
- [ ] `/shared/ExampleBlock.tsx`
- [ ] `/shared/TokenDisplay.tsx`
- [ ] `/shared/DSNavigation.tsx`
- [ ] `/shared/DosDonts.tsx`
- [ ] `/shared/SpecsTable.tsx`
- [ ] `/shared/ThemeManager.tsx`

### Design System Components

- [ ] `/components/DesignSystemButton.tsx`
- [ ] `/components/DesignSystemInput.tsx`
- [ ] `/components/DesignSystemCard.tsx`
- [ ] (todos os 27 componentes...)

---

## 📊 MÉTRICAS DE CONFORMIDADE

### Antes da Auditoria

| Categoria | Violações Esperadas |
|-----------|---------------------|
| Emojis | 200+ ocorrências |
| Cores não-sistema | 50+ ocorrências |
| Radius não-padrão | 100+ ocorrências |
| Tokens legacy | 150+ ocorrências |
| Classes Tailwind tipografia | 80+ ocorrências |

### Meta Após Auditoria

| Categoria | Meta |
|-----------|------|
| Emojis | 0 (ZERO) |
| Cores não-sistema | 0 (exceto Do's/Don'ts) |
| Radius não-padrão | <10 (exceções justificadas) |
| Tokens legacy | 0 (todos migrados) |
| Classes Tailwind tipografia | 0 (hierarquia automática) |

---

## 🔧 FERRAMENTAS DE AUDITORIA

### Script de Busca (Bash)

```bash
#!/bin/bash

echo "=== AUDITORIA DESIGN SYSTEM ==="

echo "\n1. EMOJIS:"
grep -r "[⭐✅❌🎯🏆💡🔥⚠️📊📝🚀💬🎨📁📚✨🥇🎉⚙️]" --include="*.tsx" --include="*.ts" . | wc -l

echo "\n2. CORES NÃO-SISTEMA:"
grep -rE "text-(red|green|blue|yellow|purple|pink)-[0-9]+" --include="*.tsx" . | wc -l

echo "\n3. RADIUS NÃO-PADRÃO:"
grep -rE "rounded-(md|lg|xl|2xl|3xl)" --include="*.tsx" . | wc -l

echo "\n4. TOKENS LEGACY:"
grep -r "text-primary\|text-secondary\|text-tertiary" --include="*.tsx" . | wc -l

echo "\n5. CLASSES TAILWIND TIPOGRAFIA:"
grep -rE "text-(xs|sm|lg|xl|2xl|3xl|4xl)" --include="*.tsx" . | wc -l
```

### VSCode Regex Find

```
Buscar por: [⭐✅❌🎯🏆💡🔥⚠️📊📝🚀💬🎨📁📚✨🥇🎉⚙️]
Substituir por: (vazio)
```

---

## 📝 PLANO DE EXECUÇÃO

### Fase 1: Preparação (5 min)
1. Fazer backup do código atual
2. Criar branch `audit/golden-rules`
3. Executar script de métricas inicial

### Fase 2: Remoção de Emojis (30 min)
1. Buscar todos os emojis
2. Remover um por um
3. Substituir por texto ou ícones
4. Validar cada arquivo

### Fase 3: Correção de Cores (45 min)
1. Buscar cores não-sistema
2. Mapear para tokens corretos
3. Substituir
4. Testar visualmente

### Fase 4: Padronização de Radius (20 min)
1. Buscar todos os radius
2. Substituir por `rounded-sm`
3. Identificar exceções legítimas
4. Documentar exceções

### Fase 5: Migração de Tokens (30 min)
1. Buscar tokens legacy
2. Mapear para novos tokens
3. Substituir
4. Validar contexto

### Fase 6: Limpeza de Tipografia (15 min)
1. Buscar classes Tailwind
2. Remover
3. Validar hierarquia automática

### Fase 7: Validação Final (15 min)
1. Executar script de métricas
2. Comparar antes/depois
3. Testar todas as páginas
4. Commit

---

## ✅ CRITÉRIOS DE SUCESSO

- [ ] ZERO emojis em arquivos `.tsx` e `.ts`
- [ ] ZERO cores do Tailwind (green, blue, red, etc) exceto em exemplos visuais
- [ ] 95%+ de componentes usando `rounded-sm` (4px)
- [ ] ZERO referências a `--text-primary/secondary/tertiary`
- [ ] ZERO classes `text-xl`, `font-bold`, etc em headings
- [ ] 100% das cores vêm de `globals.css`
- [ ] Documentação atualizada com exemplos corretos

---

## 📚 DOCUMENTOS DE REFERÊNCIA

- `/DS_CHAT_RULES_MASTER.md` - Regras oficiais
- `/styles/globals.css` - Cores permitidas
- `/RADIUS_4PX_STANDARD_LOG.md` - Padrão de radius
- `/TYPOGRAPHY_COLOR_IMPLEMENTATION_LOG.md` - Hierarquia de texto

---

*Script criado pelo Design System Team - QUARKS +Energia*  
**Data:** 27/10/2025  
**Status:** Pronto para execução
