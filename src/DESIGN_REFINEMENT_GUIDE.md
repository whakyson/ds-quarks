# 🎨 Guia de Refinamento do Design System QUARKS

## 📋 **VISÃO GERAL**

Este documento explica como fazer alterações gerenciáveis no Design System de forma consistente.

---

## 🎯 **FILOSOFIA DO DESIGN - ATUALIZADA**

### **Border Radius (Arredondamentos)**
```
✅ Botões: rounded-full (totalmente arredondado)
✅ Outros componentes: rounded-lg (8px)
✅ Elementos pequenos: rounded-md (6px)
```

### **Focus States**
```
❌ SEM contorno laranja agressivo
✅ Focus ring sutil com borda cinza neutra
✅ Input focus: borda ativa + ring mínimo
```

### **Transições**
```
✅ Rápidas e suaves (200ms)
✅ ease-in-out para todas animações
```

---

## 🗂️ **ARQUIVOS CENTRALIZADOS**

### **1. `/shared/DesignTokens.ts`**
**Propósito:** Configuração central de design tokens

**O que contém:**
- `DesignTokens.radius` - Todos os border-radius
- `DesignTokens.focus` - Estados de foco
- `DesignTokens.transition` - Velocidades de transição
- `DesignTokens.shadow` - Sombras
- `DesignTokens.spacing` - Espaçamentos
- `ComponentPresets` - Classes prontas para componentes

**Como usar:**
```typescript
import DesignTokens from '../shared/DesignTokens';

// Usar radius
className={DesignTokens.radius.button} // rounded-full
className={DesignTokens.radius.card}   // rounded-lg

// Usar presets
className={ComponentPresets.button.base}
```

---

### **2. `/styles/globals.css`**
**Propósito:** Tokens CSS + Dark Mode

**Tokens principais:**
```css
/* Cores */
--quarks-orange-500: var(--action-primary)  /* Primária */
--quarks-neutral-xxx           /* Escala de cinzas */

/* Semânticos */
--background-primary
--background-secondary
--text-primary
--text-secondary
--border-default
--border-active

/* Focus REFINADO */
--focus-ring: 220 13% 85%  /* Cinza neutro */
--shadow-focus: 0 0 0 2px hsl(var(--focus-ring) / 0.5)
```

**Como alterar cores:**
1. Abra `/styles/globals.css`
2. Procure por `:root {`
3. Altere os valores HSL
4. Alterações refletem em TODO o sistema

---

## 🧩 **COMPONENTES PRINCIPAIS ATUALIZADOS**

### **Button** (`/components/DesignSystemButton.tsx`)

**✅ Atualizado:**
- `rounded-full` - Totalmente arredondado
- Focus ring sutil (não laranja)
- Suporte para `leftIcon` e `rightIcon`
- Adicionado `type` prop
- Adicionado `className` prop

**Como usar:**
```tsx
<DesignSystemButton 
  variant="primary"  // primary | secondary | outline | ghost
  size="md"          // sm | md | lg
  leftIcon={<Icon />}
  rightIcon={<Icon />}
  type="submit"
  className="custom-class"
>
  Texto
</DesignSystemButton>
```

---

### **Card** (`/components/DesignSystemCard.tsx`)

**✅ Atualizado:**
- `rounded-lg` (8px) ao invés de rounded-2xl
- Variantes simplificadas: `default | outlined | elevated`
- Hover states sutis
- Adicionado `className` prop

**Como usar:**
```tsx
<DesignSystemCard
  variant="default"  // default | outlined | elevated
  padding="md"       // none | sm | md | lg
  hover={true}
  className="custom-class"
>
  Conteúdo
</DesignSystemCard>
```

---

### **Input** (`/components/DesignSystemInput.tsx`)

**✅ Atualizado:**
- `rounded-lg` (8px)
- Focus ring sutil
- Suporte para `leftIcon` e `rightIcon`
- Adicionado `value`, `onChange`, `required`
- Adicionado `className` prop

**Como usar:**
```tsx
<DesignSystemInput
  type="email"
  placeholder="Email"
  leftIcon={<Mail />}
  rightIcon={<Check />}
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  error="Mensagem de erro"
  className="custom-class"
/>
```

---

## 🔄 **COMO FAZER ALTERAÇÕES GLOBAIS**

### **Mudar cor primária:**
1. Abra `/styles/globals.css`
2. Encontre `--quarks-orange-500`
3. Altere o HSL: `28 100% 50%` para outro valor
4. **Tudo atualiza automaticamente**

### **Mudar border radius de cards:**
1. Abra `/shared/DesignTokens.ts`
2. Encontre `radius.card`
3. Altere de `'rounded-lg'` para `'rounded-xl'`
4. OU altere diretamente nos componentes se preferir específico

### **Mudar focus ring:**
1. Abra `/styles/globals.css`
2. Encontre `--focus-ring`
3. Altere de `220 13% 85%` (cinza) para outra cor HSL
4. Ajuste opacidade em `--shadow-focus`

### **Mudar velocidade de transições:**
1. Abra `/shared/DesignTokens.ts`
2. Encontre `transition.default`
3. Altere de `'transition-all duration-200'` para outro valor

---

## 📝 **CHECKLIST DE CONSISTÊNCIA**

Ao criar/editar componentes:

### **Border Radius**
- [ ] Botões usam `rounded-full`
- [ ] Cards/Inputs/Selects usam `rounded-lg`
- [ ] Elementos pequenos (checkbox) usam `rounded-md`

### **Focus States**
- [ ] SEM `focus:ring-[var(--action-primary)]`
- [ ] Usar `focus:ring-[hsl(var(--border-active))]`
- [ ] Ring offset de 1-2px (sutil)

### **Colors**
- [ ] Usar tokens CSS: `hsl(var(--background-primary))`
- [ ] Laranja apenas em ações primárias
- [ ] Texto usa `--text-primary/secondary/tertiary`

### **Transitions**
- [ ] Usar `transition-all duration-200`
- [ ] Todas animações são suaves

### **Props**
- [ ] Adicionar `className` prop para customização
- [ ] Suportar `leftIcon` e `rightIcon` quando aplicável
- [ ] Props de tamanho: `sm | md | lg`

---

## 🎨 **GUIA VISUAL DE TOKENS**

### **Cores**
```
Primária:    var(--action-primary)  → Botões, links, ações
Hover:       var(--action-primary-hover)  → Hover de primária
Active:      #CC6000  → Active de primária

Background:
  Primary:   #FFFFFF  → Branco
  Secondary: #FAFAFA  → Cinza claro
  Tertiary:  #F4F5F6  → Cinza mais claro

Text:
  Primary:   #1E232A  → Texto principal
  Secondary: #6C737E  → Texto secundário
  Tertiary:  #ADB3BC  → Texto terciário

Border:
  Default:   #D4D8DD  → Borda padrão
  Active:    #ADB3BC  → Borda ativa (focus)
```

### **Spacing (8pt Grid)**
```
4px  → gap-1, p-1
8px  → gap-2, p-2
12px → gap-3, p-3
16px → gap-4, p-4
24px → gap-6, p-6
32px → gap-8, p-8
48px → gap-12, p-12
```

### **Border Radius**
```
rounded-md   → 6px  (checkbox, small elements)
rounded-lg   → 8px  (cards, inputs, selects) ← PADRÃO
rounded-xl   → 16px (modals, containers)
rounded-2xl  → 24px (sections)
rounded-full → 100% (buttons, avatars, badges)
```

### **Shadows**
```
shadow-sm  → Sutil
shadow-md  → Padrão
shadow-lg  → Elevado
shadow-xl  → Modal
```

---

## 🚀 **WORKFLOW DE ATUALIZAÇÃO**

### **1. Planejamento**
- Identifique o que quer mudar
- Verifique se é global ou específico
- Leia este guia

### **2. Mudanças Globais**
```
📁 /styles/globals.css       → Cores, tokens CSS
📁 /shared/DesignTokens.ts   → Radius, focus, presets
```

### **3. Mudanças Específicas**
```
📁 /components/DesignSystem[Nome].tsx  → Componente individual
```

### **4. Teste**
- Navegue por todas páginas do DS
- Verifique consistência visual
- Teste dark mode (se aplicável)

### **5. Documente**
- Atualize este arquivo se criar nova convenção
- Mantenha `/DS_README.md` atualizado

---

## 🔧 **EXEMPLOS PRÁTICOS**

### **Exemplo 1: Mudar cor primária para azul**
```css
/* /styles/globals.css */
:root {
  /* ANTES */
  --quarks-orange-500: 28 100% 50%;  /* Laranja */
  
  /* DEPOIS */
  --quarks-blue-500: 220 90% 50%;    /* Azul */
}
```

### **Exemplo 2: Aumentar border radius de cards**
```typescript
// /shared/DesignTokens.ts
export const DesignTokens = {
  radius: {
    // ANTES
    card: 'rounded-lg',  // 8px
    
    // DEPOIS  
    card: 'rounded-xl',  // 16px
  }
}
```

### **Exemplo 3: Criar novo preset de botão**
```typescript
// /shared/DesignTokens.ts
export const ComponentPresets = {
  button: {
    // ... existentes
    danger: 'bg-red-500 text-[hsl(var(--text-on-primary))] hover:bg-red-600',
  }
}
```

---

## ⚠️ **AVISOS IMPORTANTES**

### **NÃO FAÇA:**
- ❌ Usar valores fixos (`rounded-2xl`) ao invés de tokens
- ❌ Criar variações de cores sem documentar
- ❌ Ignorar o sistema de tokens
- ❌ Usar `focus:ring-[var(--action-primary)]` (laranja agressivo)

### **SEMPRE FAÇA:**
- ✅ Usar tokens CSS variables quando possível
- ✅ Manter consistência de `rounded-full` em botões
- ✅ Documentar mudanças neste arquivo
- ✅ Testar em todas variantes de componentes

---

## 📊 **MAPA DE COMPONENTES**

| Componente | Border Radius | Focus Style | Atualizado |
|------------|---------------|-------------|------------|
| Button | rounded-full | ring sutil | ✅ |
| Card | rounded-lg | - | ✅ |
| Input | rounded-lg | border+ring | ✅ |
| Select | rounded-lg | border+ring | ⏳ |
| Textarea | rounded-lg | border+ring | ⏳ |
| Badge | rounded-lg | - | ⏳ |
| Dialog | rounded-lg | - | ⏳ |
| Alert | rounded-lg | - | ⏳ |
| Checkbox | rounded-md | ring sutil | ⏳ |
| Radio | rounded-full | ring sutil | ⏳ |
| Avatar | rounded-full | - | ✅ |

**Legenda:**
- ✅ Atualizado e consistente
- ⏳ Pendente de atualização
- ❌ Precisa revisão

---

## 🎯 **PRÓXIMOS PASSOS**

1. [ ] Atualizar todos componentes restantes (⏳)
2. [ ] Revisar todas páginas de documentação
3. [ ] Criar versão dark mode completa
4. [ ] Documentar acessibilidade (WCAG)
5. [ ] Criar temas alternativos (blue, green)

---

**Última atualização:** Outubro 2025  
**Versão:** 3.1 - Refinamento de Design  
**Mantido por:** Time QUARKS Design System

