# 🔍 METODOLOGIA DE REVISÃO - PÁGINA POR PÁGINA

## 📋 **OBJETIVO**

Criar um processo sistemático onde:
1. ✅ Revisamos cada página individualmente
2. ✅ Identificamos padrões e oportunidades de melhoria
3. ✅ Atualizamos a configuração central
4. ✅ Mudanças propagam automaticamente
5. ✅ Documentação é atualizada

---

## 🔄 **WORKFLOW DE REVISÃO**

```
┌─────────────────────────────────────────────────────────────┐
│  1. SELECIONAR PÁGINA                                       │
│     ↓                                                        │
│  2. REVISAR COMPONENTE                                      │
│     ↓                                                        │
│  3. IDENTIFICAR MELHORIAS                                   │
│     ↓                                                        │
│  4. ATUALIZAR CONFIG (se necessário)                        │
│     ↓                                                        │
│  5. APLICAR MUDANÇAS                                        │
│     ↓                                                        │
│  6. VALIDAR RESULTADO                                       │
│     ↓                                                        │
│  7. DOCUMENTAR & SEGUIR                                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 📝 **TEMPLATE DE REVISÃO**

### **Passo 1: Informações da Página**

```markdown
📄 **Página:** ButtonPage.tsx
📦 **Componente:** DesignSystemButton.tsx
📅 **Data:** 2025-01-27
👤 **Revisor:** [Nome]
🎯 **Prioridade:** Alta / Média / Baixa
```

### **Passo 2: Checklist de Revisão**

#### **✅ Visual & Layout**
- [ ] Border radius está correto? (button = full, outros = lg)
- [ ] Espaçamento segue 8pt grid?
- [ ] Cores estão usando tokens corretos?
- [ ] Tipografia está consistente?
- [ ] Dark mode funciona bem?

#### **✅ Funcionalidade**
- [ ] Estados (hover, focus, active, disabled) funcionam?
- [ ] Focus state é sutil (não laranja agressivo)?
- [ ] Animações/transições são suaves?
- [ ] Prop `className` permite customização?
- [ ] Variantes estão completas?

#### **✅ Acessibilidade**
- [ ] ARIA labels corretos?
- [ ] Keyboard navigation funciona?
- [ ] Contraste de cores é suficiente (WCAG AA)?
- [ ] Screen readers funcionam bem?
- [ ] Focus visible é claro?

#### **✅ Código**
- [ ] Props estão tipadas (TypeScript)?
- [ ] Inline styles foram removidos?
- [ ] Usa classes Tailwind + config tokens?
- [ ] Código está limpo e legível?
- [ ] Sem console.log ou código comentado?

#### **✅ Documentação**
- [ ] Exemplos de uso estão claros?
- [ ] Props table está completa?
- [ ] Variantes estão documentadas?
- [ ] Best practices estão descritas?
- [ ] Code snippets estão corretos?

### **Passo 3: Melhorias Identificadas**

```markdown
### 🔧 Melhorias Propostas

1. **[Descrição da melhoria 1]**
   - **Problema:** [O que está errado]
   - **Solução:** [Como corrigir]
   - **Impacto:** [Onde mais isso se aplica]
   - **Config afetada:** /config/components.config.ts

2. **[Descrição da melhoria 2]**
   ...
```

### **Passo 4: Propagação de Mudanças**

```markdown
### 🔄 Mudanças que Propagam Automaticamente

**Mudança:** Border radius de Badge: full → lg

**Afeta:**
- ✅ /components/DesignSystemBadge.tsx
- ✅ /components-docs/BadgePage.tsx (exemplos)
- ✅ /patterns/* (todos que usam Badge)
- ✅ /specimens/* (todos que usam Badge)

**Config atualizada:**
- ✅ /config/components.config.ts → badgeConfig.radius
```

### **Passo 5: Validação**

```markdown
### ✅ Checklist de Validação

- [ ] Componente atualizado funciona
- [ ] Exemplos na documentação refletem mudanças
- [ ] Todas as variantes testadas
- [ ] Dark mode testado
- [ ] Responsive testado
- [ ] Sem regressões visuais
- [ ] Performance OK (Lighthouse)
```

### **Passo 6: Aprovação & Next Steps**

```markdown
### ✅ Status

- **Aprovado:** ✅ Sim / ❌ Não
- **Observações:** [Notas adicionais]
- **Próxima página:** [Nome da próxima]

### 📊 Progresso Geral

Páginas revisadas: X/50
Componentes atualizados: Y/26
```

---

## 📊 **ORDEM DE REVISÃO SUGERIDA**

### **🔵 FASE 1: Componentes Core (Semana 1)**

1. ✅ **ButtonPage** → DesignSystemButton
2. ✅ **InputPage** → DesignSystemInput
3. ✅ **CardPage** → DesignSystemCard
4. ⏳ **SelectPage** → DesignSystemSelect
5. ⏳ **TextareaPage** → DesignSystemTextarea
6. ⏳ **CheckboxPage** → DesignSystemCheckbox
7. ⏳ **RadioPage** → DesignSystemRadio

### **🟢 FASE 2: Componentes de Feedback (Semana 2)**

8. ⏳ **AlertPage** → DesignSystemAlert
9. ⏳ **ToastPage** → DesignSystemToast
10. ⏳ **DialogPage** → DesignSystemDialog
11. ⏳ **TooltipPage** → DesignSystemTooltip
12. ⏳ **ProgressBarPage** → DesignSystemProgressBar

### **🟡 FASE 3: Componentes de Navegação (Semana 3)**

13. ⏳ **TabsPage** → DesignSystemTabs
14. ⏳ **BreadcrumbPage** → DesignSystemBreadcrumb
15. ⏳ **PaginationPage** → DesignSystemPagination
16. ⏳ **StepperPage** → DesignSystemStepper
17. ⏳ **AccordionPage** → DesignSystemAccordion

### **🟠 FASE 4: Componentes Avançados (Semana 4)**

18. ⏳ **TablePage** → DesignSystemTable
19. ⏳ **DropdownPage** → DesignSystemDropdown
20. ⏳ **SwitchPage** → DesignSystemSwitch
21. ⏳ **SliderPage** → DesignSystemSlider
22. ⏳ **FileUploadPage** → DesignSystemFileUpload
23. ⏳ **BadgePage** → DesignSystemBadge
24. ⏳ **AvatarPage** → DesignSystemAvatar
25. ⏳ **SkeletonPage** → DesignSystemSkeleton
26. ⏳ **WidgetPage** → DesignSystemWidget

### **🟣 FASE 5: Foundation & Patterns (Semana 5)**

27. ⏳ **ColorsPage**
28. ⏳ **TypographyPage**
29. ⏳ **SpacingPage**
30. ⏳ **IconsPage**
31. ⏳ **ElevationPage**
32. ⏳ **RadiusPage**
33. ⏳ **TokensPage**

34-50. ⏳ **Patterns Pages**

---

## 🤖 **IA COMO ORQUESTRADOR**

### **O que a IA deve fazer em cada revisão:**

1. **Analisar o componente atual**
   - Comparar com referências (Banco Inter, Material 3, etc)
   - Identificar inconsistências
   - Sugerir melhorias

2. **Propor mudanças na config**
   - Atualizar `/config/components.config.ts`
   - Mapear componentes afetados
   - Calcular impacto das mudanças

3. **Implementar mudanças**
   - Atualizar componente
   - Propagar para documentação
   - Atualizar specimens

4. **Validar resultado**
   - Checar acessibilidade
   - Verificar responsividade
   - Testar dark mode
   - Confirmar performance

5. **Documentar decisões**
   - Explicar o "porquê" de cada mudança
   - Referenciar DS de inspiração
   - Adicionar ao changelog

6. **Apresentar opções**
   - Mostrar alternativas
   - Comparar com concorrentes
   - Justificar recomendação

---

## 🎯 **EXEMPLO PRÁTICO: REVISÃO DO BUTTON**

### **1. Análise Inicial**

```markdown
📄 Página: ButtonPage.tsx
📦 Componente: DesignSystemButton.tsx

**Estado atual:**
- ✅ Border radius: rounded-full (correto)
- ❌ Focus ring: laranja agressivo
- ✅ Variantes: primary, secondary, outline, ghost
- ⚠️  Falta: leftIcon, rightIcon props
- ⚠️  Falta: loading state

**Referências:**
- Banco Inter: rounded-full ✅, loading state ✅
- Material 3: elevation on hover, ripple effect
- Ant Design: leftIcon/rightIcon, size variants
```

### **2. Melhorias Propostas**

```markdown
1. **Trocar focus ring laranja por neutro**
   - Config: /config/components.config.ts → buttonConfig.focus
   - Impacto: Todos os botões do sistema
   - Referência: Material 3 (foco sutil)

2. **Adicionar leftIcon e rightIcon props**
   - Config: Não necessário (é prop do componente)
   - Referência: Ant Design, GitHub Primer

3. **Adicionar loading state**
   - Config: buttonConfig.loading
   - Referência: Banco Inter, Polaris
```

### **3. Mudanças Aplicadas**

```typescript
// /config/components.config.ts
export const buttonConfig = {
  focus: {
    ringColor: 'hsl(var(--border-active))', // ← mudou de laranja
  },
  // ...
}
```

```tsx
// /components/DesignSystemButton.tsx
interface Props {
  leftIcon?: ReactNode;  // ← adicionado
  rightIcon?: ReactNode; // ← adicionado
  loading?: boolean;     // ← adicionado
}
```

### **4. Propagação**

```markdown
✅ DesignSystemButton.tsx atualizado
✅ ButtonPage.tsx exemplos atualizados
✅ Todos specimens usando Button atualizados
✅ Focus ring agora é neutro em TODOS componentes que herdaram a config
```

### **5. Documentação**

```markdown
## Changelog

### [1.1.0] - 2025-01-27

#### Button
- 🔧 **BREAKING:** Focus ring mudou de laranja (var(--action-primary)) para neutro (--border-active)
- ✨ Adicionado props: leftIcon, rightIcon, loading
- 📝 Exemplos atualizados na documentação
- ♿ Melhorada acessibilidade do focus state

**Migração:**
Nenhuma ação necessária. Mudança é apenas visual.

**Referências:**
- Material Design 3: Focus states
- Ant Design: Icon props
- Banco Inter: Loading state
```

---

## 📊 **TRACKING DE PROGRESSO**

### **Dashboard de Revisão**

```markdown
## 📈 Status Geral

Total de páginas: 50
Revisadas: 3/50 (6%)
Componentes atualizados: 10/26 (38%)
Tokens centralizados: 100% ✅

## 🎯 Esta Semana

- [ ] ButtonPage
- [ ] InputPage
- [ ] CardPage
- [ ] SelectPage
- [ ] TextareaPage

## ✅ Concluídas

- ✅ ButtonPage (27/01)
- ✅ InputPage (27/01)
- ✅ CardPage (27/01)

## ⏳ Próximas

- SelectPage
- TextareaPage
- CheckboxPage
```

---

## 🔄 **SISTEMA DE PROPAGAÇÃO AUTOMÁTICA**

### **Como funciona:**

```typescript
// Exemplo: Mudança no border radius de Card

// 1. Atualizar config
export const cardConfig = {
  radius: '8px', // mudou de '16px' para '8px'
}

// 2. Componente usa a config
export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-lg', // ← usa cardConfig.radius via Tailwind
        className
      )}
      {...props}
    />
  );
}

// 3. TODAS as instâncias de Card no sistema são atualizadas! ✅
// - DashboardSpecimen.tsx
// - LandingPageSpecimen.tsx
// - CardPage.tsx
// - Patterns/*
```

### **Benefícios:**

✅ **1 mudança → N componentes atualizados**
✅ **Consistência garantida**
✅ **Manutenção fácil**
✅ **Documentação sempre sincronizada**
✅ **Menos bugs**

---

## ✅ **APROVAÇÃO FINAL**

Após cada revisão, o usuário deve:

1. ✅ **Revisar visualmente** o componente
2. ✅ **Testar interações** (hover, click, keyboard)
3. ✅ **Aprovar ou solicitar ajustes**
4. ✅ **Seguir para próximo componente**

---

## 🚀 **READY TO START?**

**Próximo passo:** Começar pela primeira página da fila

```markdown
📄 Próxima revisão: ButtonPage.tsx
📦 Componente: DesignSystemButton.tsx
⏱️  Tempo estimado: 30 minutos
🎯 Prioridade: Alta
```

**Você aprova esta metodologia e quer começar?** 🎯
