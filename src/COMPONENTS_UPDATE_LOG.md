# 📋 Log de Atualização de Componentes

## 🎯 Objetivo da Atualização
Padronizar todos os componentes do Design System QUARKS seguindo a nova filosofia de design:
- Botões: `rounded-full` (totalmente arredondados)
- Outros componentes: `rounded-lg` (8px)
- Focus states sutis (sem laranja agressivo)
- Adicionar prop `className` em todos
- Melhorar acessibilidade

---

## ✅ Componentes Atualizados

### **1. DesignSystemButton** ✅
**Arquivo:** `/components/DesignSystemButton.tsx`

**Mudanças:**
- ✅ Mantido `rounded-full`
- ✅ Focus ring: `focus:ring-[hsl(var(--border-active))]` (cinza neutro)
- ✅ Adicionado `leftIcon` e `rightIcon` props
- ✅ Adicionado `type` prop
- ✅ Adicionado `className` prop
- ✅ Variante outline refinada (sem laranja no texto)

**Antes:**
```tsx
focus:ring-[var(--action-primary)]  // Laranja agressivo
```

**Depois:**
```tsx
focus:ring-[hsl(var(--border-active))] focus:ring-offset-1  // Sutil
```

---

### **2. DesignSystemCard** ✅
**Arquivo:** `/components/DesignSystemCard.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-2xl` para `rounded-lg` (8px)
- ✅ Variantes simplificadas: `default | outlined | elevated`
- ✅ Removidas variantes `primary`, `secondary`, `bordered`, `gradient`
- ✅ Hover sutil (sem laranja)
- ✅ Adicionado `className` prop
- ✅ Ícones com `rounded-lg`

**Antes:**
```tsx
<div className="rounded-2xl hover:border-[var(--action-primary)]">
```

**Depois:**
```tsx
<div className="rounded-lg hover:border-[hsl(var(--border-active))]">
```

---

### **3. DesignSystemInput** ✅
**Arquivo:** `/components/DesignSystemInput.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-xl` para `rounded-lg`
- ✅ Focus: `focus:border-[hsl(var(--border-active))] focus:ring-1`
- ✅ Adicionado `leftIcon` e `rightIcon` separados
- ✅ Adicionado `value`, `onChange`, `required`
- ✅ Adicionado `className` prop
- ✅ Label com asterisco (*) se required

**Antes:**
```tsx
focus:ring-2 focus:ring-[var(--action-primary)]
```

**Depois:**
```tsx
focus:border-[hsl(var(--border-active))] focus:ring-1 focus:ring-[hsl(var(--border-active))]
```

---

### **4. DesignSystemBadge** ✅
**Arquivo:** `/components/DesignSystemBadge.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-full` para `rounded-lg` (8px)
- ✅ Variante `accent` renomeada para `primary`
- ✅ Adicionada variante `neutral`
- ✅ Suporte dark mode (cores dark)
- ✅ Adicionado `className` prop
- ✅ Font weight: `font-semibold` → `font-medium`

**Antes:**
```tsx
<span className="rounded-full font-semibold">
```

**Depois:**
```tsx
<span className="rounded-lg font-medium">
```

---

### **5. DesignSystemSelect** ✅
**Arquivo:** `/components/DesignSystemSelect.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-xl` para `rounded-lg`
- ✅ Focus: `focus:border-[hsl(var(--border-active))] focus:ring-1`
- ✅ Dropdown menu com `rounded-lg`
- ✅ Item selecionado: bg cinza ao invés de laranja
- ✅ Adicionado `required` prop
- ✅ Adicionado `className` prop
- ✅ Padding reduzido (px-3 ao invés de px-4)

**Antes:**
```tsx
focus:ring-2 focus:ring-[var(--action-primary)]
bg-[hsl(var(--action-primary))]/10 text-[hsl(var(--action-primary))]  // Item selecionado
```

**Depois:**
```tsx
focus:border-[hsl(var(--border-active))] focus:ring-1
bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))]
```

---

### **6. DesignSystemTextarea** ✅
**Arquivo:** `/components/DesignSystemTextarea.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-xl` para `rounded-lg`
- ✅ Focus: `focus:border-[hsl(var(--border-active))] focus:ring-1`
- ✅ Label com asterisco (*) se required
- ✅ Padding reduzido (px-3 py-2.5)
- ✅ Transição: `duration-200`

**Antes:**
```tsx
rounded-xl focus:ring-2 focus:ring-[var(--action-primary)]
```

**Depois:**
```tsx
rounded-lg focus:border-[hsl(var(--border-active))] focus:ring-1
```

---

### **7. DesignSystemAlert** ✅
**Arquivo:** `/components/DesignSystemAlert.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-xl` para `rounded-lg`
- ✅ Tipografia com classes Tailwind ao invés de inline styles
- ✅ `text-sm` e `leading-relaxed`

**Antes:**
```tsx
<div className="rounded-xl">
  <div style={{ fontSize: '14px', fontWeight: 600 }}>
```

**Depois:**
```tsx
<div className="rounded-lg">
  <div className="text-sm font-semibold">
```

---

### **8. DesignSystemDialog** ✅
**Arquivo:** `/components/DesignSystemDialog.tsx`

**Mudanças:**
- ✅ Mudado de `rounded-2xl` para `rounded-lg`
- ✅ Tipografia com classes Tailwind
- ✅ Título: `text-xl font-semibold`

**Antes:**
```tsx
rounded-2xl
style={{ fontSize: '20px', fontWeight: 600 }}
```

**Depois:**
```tsx
rounded-lg
className="text-xl font-semibold"
```

---

### **9. DesignSystemCheckbox** ✅
**Arquivo:** `/components/DesignSystemCheckbox.tsx`

**Mudanças:**
- ✅ Mantido `rounded-md` (6px) - correto para checkbox
- ✅ Focus ring: `focus:ring-[hsl(var(--border-active))]`
- ✅ Hover: `hover:border-[hsl(var(--border-active))]`
- ✅ Adicionado `className` prop
- ✅ Tipografia: `text-sm font-medium`

**Antes:**
```tsx
focus:ring-[var(--action-primary)]
hover:border-[var(--action-primary)]
```

**Depois:**
```tsx
focus:ring-[hsl(var(--border-active))] focus:ring-offset-1
hover:border-[hsl(var(--border-active))]
```

---

## ⏳ Componentes Pendentes

### **Próximos a atualizar:**

1. **DesignSystemRadio** ⏳
   - Manter `rounded-full`
   - Atualizar focus ring
   - Adicionar `className`

2. **DesignSystemSwitch** ⏳
   - Revisar animações
   - Focus sutil
   - Adicionar `className`

3. **DesignSystemAccordion** ⏳
   - Items com `rounded-lg`
   - Focus sutil
   - Adicionar `className`

4. **DesignSystemDropdown** ⏳
   - Menu com `rounded-lg`
   - Items hover sutis
   - Adicionar `className`

5. **DesignSystemTooltip** ⏳
   - `rounded-lg`
   - Adicionar `className`

6. **DesignSystemSkeleton** ⏳
   - `rounded-lg` por padrão
   - Adicionar variantes

7. **DesignSystemSlider** ⏳
   - Thumb com focus sutil
   - Adicionar `className`

8. **DesignSystemProgressBar** ⏳
   - Revisar radius
   - Adicionar `className`

9. **DesignSystemTable** ⏳
   - Cells com padding consistente
   - Hover sutis

10. **DesignSystemPagination** ⏳
    - Números com `rounded-lg`
    - Focus sutil

11. **DesignSystemBreadcrumb** ⏳
    - Links com hover sutil
    - Adicionar `className`

12. **DesignSystemTabs** ⏳
    - Tab ativo sem laranja agressivo
    - `rounded-lg` nos tabs

13. **DesignSystemStepper** ⏳
    - Steps com cores sutis
    - Adicionar `className`

14. **DesignSystemWidget** ⏳
    - Container com `rounded-lg`
    - Adicionar `className`

15. **DesignSystemFileUpload** ⏳
    - Área de drop com `rounded-lg`
    - Focus sutil

16. **DesignSystemAvatar** ✅ (já usa `rounded-full`)
    - Apenas adicionar `className` se necessário

---

## 📊 Progresso

```
Atualizados:    9/26  (35%)
Pendentes:     17/26  (65%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🎯 Padrão de Atualização

### **Checklist para cada componente:**

- [ ] Atualizar border-radius conforme regra
- [ ] Substituir focus ring laranja por neutro
- [ ] Adicionar prop `className`
- [ ] Substituir inline styles por Tailwind classes
- [ ] Adicionar suporte dark mode (se aplicável)
- [ ] Atualizar hover states (sem laranja)
- [ ] Adicionar required indicator (se form input)
- [ ] Transições: `duration-200`
- [ ] Testar variantes
- [ ] Atualizar página de documentação

---

## 🔍 Regras de Radius

```tsx
// Botões
rounded-full  ← SEMPRE para botões

// Inputs, Cards, Selects, Textareas, Dropdowns, Tooltips
rounded-lg  (8px)  ← PADRÃO para componentes

// Elementos pequenos (checkbox, small icons)
rounded-md  (6px)

// Avatares, Radio buttons, Badges circulares
rounded-full

// Containers grandes (Modals, Sections)
rounded-lg ou rounded-xl  (max 16px)
```

---

## 🎨 Regras de Focus

```tsx
// ERRADO ❌
focus:ring-2 focus:ring-[var(--action-primary)]  // Laranja agressivo

// CERTO ✅
focus:ring-2 focus:ring-[hsl(var(--border-active))] focus:ring-offset-1

// Para inputs (mais sutil)
focus:border-[hsl(var(--border-active))] focus:ring-1 focus:ring-[hsl(var(--border-active))]
```

---

## 📝 Notas Importantes

1. **Props `className`:** Todos os componentes devem aceitar className para permitir customização
2. **Dark Mode:** Usar classes dark: quando aplicável
3. **Inline Styles:** Evitar. Usar classes Tailwind
4. **Typography:** Usar classes text-sm, text-xs, font-medium, etc
5. **Transitions:** Sempre `duration-200` para consistência
6. **Accessibility:** Manter suporte a screen readers e keyboard navigation

---

## 🚀 Próximos Passos

1. ✅ Concluir atualização dos 17 componentes restantes
2. ✅ Atualizar todas as páginas de documentação
3. ✅ Criar exemplos de uso do className prop
4. ✅ Revisar Specimens para usar componentes atualizados
5. ✅ Criar página de Theming no Design System
6. ✅ Documentar dark mode completo

---

**Última atualização:** Outubro 2025  
**Versão:** 3.1 - Refinamento em Progresso  
**Status:** 35% dos componentes atualizados

