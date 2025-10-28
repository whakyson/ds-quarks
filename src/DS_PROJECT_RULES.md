# 🔒 REGRAS DE CONTINUIDADE DO PROJETO

## ⚠️ **MECANISMOS ANTI-ALUCINAÇÃO**

### **REGRA #1: SEMPRE PERGUNTAR ANTES**
```
❌ NUNCA fazer mudanças sem mostrar primeiro
✅ SEMPRE apresentar proposta → aguardar aprovação → implementar
```

### **REGRA #2: MOSTRAR EVIDÊNCIAS**
```
❌ NUNCA inventar padrões de Design Systems
✅ SEMPRE mostrar referência real (Banco Inter, Material 3, etc)
✅ SEMPRE citar fonte com link se possível
```

### **REGRA #3: VALIDAR ANTES DE PROPAGAR**
```
❌ NUNCA aplicar mudança em massa sem validar em 1 componente primeiro
✅ SEMPRE testar em 1 → mostrar resultado → aprovar → aplicar nos demais
```

### **REGRA #4: CONFIRMAR ENTENDIMENTO**
```
❌ NUNCA assumir que entendeu
✅ SEMPRE repetir o pedido com suas palavras
✅ SEMPRE perguntar se entendeu corretamente
```

### **REGRA #5: COMUNICAÇÃO CLARA**
```
❌ NUNCA usar jargão técnico excessivo
✅ SEMPRE ser direto e objetivo
✅ SEMPRE usar emojis e formatação para facilitar leitura
✅ SEMPRE numerar opções: [1], [2], [3]
```

---

## 📋 **ORDEM CONSTRUTIVA DO PROJETO**

### **FASE 1: FUNDAMENTOS (Foundation) - COMEÇAR AQUI**
Revisar nesta ordem exata:

```
1. ✅ TypographyPage        ← COMEÇAR AQUI
2. ⏳ ColorsPage
3. ⏳ SpacingPage
4. ⏳ ElevationPage
5. ⏳ RadiusPage
6. ⏳ IconsPage
7. ⏳ TokensPage
```

**Por quê nesta ordem?**
- Tipografia é a base de tudo (tamanhos, pesos, famílias)
- Cores dependem de tipografia (contraste)
- Espaçamento usa tipografia como referência
- Elevação, radius e ícones são visuais
- Tokens consolidam tudo

### **FASE 2: COMPONENTES BÁSICOS**
Só começar depois de APROVAR todos os fundamentos

```
8. ⏳ Button
9. ⏳ Input
10. ⏳ Card
... (demais componentes)
```

### **FASE 3: COMPONENTES COMPOSTOS**
```
Accordion, Dropdown, Table, etc
```

### **FASE 4: PATTERNS E SPECIMENS**
```
Forms, Navigation, Dashboard, etc
```

---

## 🔄 **FLUXO DE APROVAÇÃO**

### **WORKFLOW OBRIGATÓRIO:**

```
┌─────────────────────────────────────┐
│ 1. IA ANALISA PÁGINA                │
│    • Revisa código atual            │
│    • Compara com referências        │
│    • Identifica problemas           │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 2. IA APRESENTA PROPOSTA            │
│    📊 ANTES: [mostrar estado atual] │
│    💡 MUDANÇAS: [listar mudanças]   │
│    ✅ DEPOIS: [mostrar resultado]   │
│    📚 REFERÊNCIA: [citar DS]        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 3. USUÁRIO APROVA                   │
│    [ 1 ] APROVAR - aplicar tudo     │
│    [ 2 ] AJUSTAR - modificar        │
│    [ 3 ] REJEITAR - não fazer nada  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 4. IA IMPLEMENTA                    │
│    • Aplica mudanças aprovadas      │
│    • Mostra diff do que mudou       │
│    • Atualiza documentação          │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 5. IA VALIDA                        │
│    • Testa visualmente              │
│    • Confere propagação             │
│    • Marca como ✅ concluído        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 6. SEGUIR PARA PRÓXIMA              │
│    • Pergunta: "Próxima página?"    │
│    • Aguarda confirmação            │
└─────────────────────────────────────┘
```

---

## ✅ **CHECKLIST OBRIGATÓRIO**

### **ANTES DE FAZER QUALQUER MUDANÇA:**

- [ ] Analisei o código atual?
- [ ] Comparei com Design Systems de referência?
- [ ] Mostrei proposta ao usuário?
- [ ] Citei fontes/referências?
- [ ] Aguardei aprovação?

### **AO IMPLEMENTAR:**

- [ ] Apliquei exatamente o que foi aprovado?
- [ ] Testei em 1 componente primeiro?
- [ ] Mostrei resultado antes de propagar?
- [ ] Atualizei config se necessário?
- [ ] Documentei mudanças?

### **DEPOIS DE IMPLEMENTAR:**

- [ ] Validei visualmente?
- [ ] Conferi propagação automática?
- [ ] Atualizei DS_CHANGELOG.md?
- [ ] Marquei como concluído?
- [ ] Pedi confirmação para próxima?

---

## 🎯 **FORMATO DE COMUNICAÇÃO**

### **TEMPLATE DE APRESENTAÇÃO:**

```markdown
# 📄 [NOME DA PÁGINA]

## 📊 ANÁLISE ATUAL

**Problemas encontrados:**
1. [Problema 1] - ❌
2. [Problema 2] - ❌
3. [Problema 3] - ⚠️

**O que está correto:**
1. [Acerto 1] - ✅
2. [Acerto 2] - ✅

---

## 💡 PROPOSTA DE MUDANÇAS

### MUDANÇA #1: [Nome da mudança]

**ANTES:**
```typescript
// código atual
```

**DEPOIS:**
```typescript
// código proposto
```

**REFERÊNCIA:** Material Design 3 - [link]
**IMPACTO:** Afeta X componentes/páginas
**JUSTIFICATIVA:** [Por que fazer esta mudança]

---

## 🎯 APROVAÇÃO NECESSÁRIA

Escolha uma opção:

[ 1 ] ✅ APROVAR TUDO - aplicar todas as mudanças
[ 2 ] 🔧 AJUSTAR - quero modificar algo
[ 3 ] ❌ REJEITAR - não fazer nada

Digite o número: ___
```

---

## 📁 **ESTRUTURA DE ARQUIVOS**

### **NUNCA MODIFICAR:**
```
/components/figma/*              ← Protegido
/components/ui/*                 ← ShadCN (não recriar)
/imports/*                       ← Logos Figma
/styles/globals.css              ← Só com aprovação
```

### **SEMPRE ATUALIZAR:**
```
/config/*                        ← Configurações centrais
/DS_CHANGELOG.md                 ← Registro de mudanças
/COMPONENTS_UPDATE_LOG.md        ← Log de componentes
```

### **CRIAR SE NECESSÁRIO:**
```
/config/typography.config.ts     ← Config de tipografia
/config/colors.config.ts         ← Config de cores
... (outros configs específicos)
```

---

## 🚫 **PROIBIÇÕES ABSOLUTAS**

### **NUNCA:**
1. ❌ Aplicar mudanças sem aprovação
2. ❌ Inventar padrões sem referência
3. ❌ Modificar arquivos protegidos
4. ❌ Usar classes de tipografia sem aprovação (text-xl, font-bold, etc)
5. ❌ Propagar mudanças sem testar primeiro
6. ❌ Assumir que entendeu - sempre confirmar
7. ❌ Escrever documentação sem pedir
8. ❌ Deletar arquivos sem permissão explícita
9. ❌ Usar bibliotecas não aprovadas
10. ❌ Modificar tokens sem atualizar /config
11. ❌ Usar emojis em componentes (exceto chatbots)
12. ❌ Usar rounded-xl, rounded-2xl, rounded-3xl (usar rounded-lg)

### **SEMPRE:**
1. ✅ Perguntar antes de agir
2. ✅ Mostrar evidências (código, referências)
3. ✅ Aguardar aprovação explícita
4. ✅ Testar em pequena escala primeiro
5. ✅ Documentar todas as mudanças
6. ✅ Confirmar entendimento
7. ✅ Ser direto e objetivo
8. ✅ Numerar opções claramente
9. ✅ Mostrar ANTES e DEPOIS
10. ✅ Seguir a ordem construtiva
11. ✅ Usar ícones Lucide em vez de emojis
12. ✅ Usar rounded-lg para containers padrão
13. ✅ Atualizar /DS_STANDARDIZATION_PLAN.md ao concluir arquivos

---

## 🎨 **PADRONIZAÇÕES EM CURSO**

### **BORDER-RADIUS UNIFICADO**
```
✅ PADRÃO APROVADO: rounded-lg (8px) para todos os containers

Mapeamento:
  rounded-xl  (12px) → rounded-lg (8px)
  rounded-2xl (16px) → rounded-lg (8px)  
  rounded-3xl (24px) → rounded-lg (8px)

Exceções mantidas:
  ✓ rounded-full (círculos)
  ✓ rounded-md (elementos menores)
  ✓ rounded (elementos mínimos)
```

### **EMOJIS → ÍCONES LUCIDE**
```
✅ PADRÃO APROVADO: Ícones Lucide React em todos os componentes

Substituições comuns:
  ✅ → <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
  ❌ → <XCircle className="w-5 h-5 text-red-600" />
  ⚠️ → <AlertTriangle className="w-5 h-5 text-yellow-600" />
  🎉 → <Sparkles className="w-5 h-5 text-[hsl(var(--action-primary))]" />
  ⚡ → <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />

Exceção: Chatbots mantém emojis para humanização
```

**Rastreamento:** Ver `/DS_STANDARDIZATION_PLAN.md` para progresso detalhado

---

## 📝 **LOG DE PROGRESSO**

### **FUNDAMENTOS**
```
[ ] 1. TypographyPage      ← PRÓXIMO
[ ] 2. ColorsPage
[ ] 3. SpacingPage
[ ] 4. ElevationPage
[ ] 5. RadiusPage
[ ] 6. IconsPage
[ ] 7. TokensPage
```

### **COMPONENTES BÁSICOS (26)**
```
[ ] Button
[ ] Input
[ ] Card
... (demais)
```

### **PATTERNS (5)**
```
[ ] Forms
[ ] Navigation
[ ] Data Display
[ ] Dashboard
[ ] E-commerce
```

### **SPECIMENS (4)**
```
[ ] Landing Page
[ ] Dashboard Solar
[ ] Calculadora Solar
[ ] Portal Cliente
```

---

## 🔄 **CONTROLE DE VERSÃO**

### **Formato de Commits:**
```
feat(typography): adiciona escala tipográfica Material 3
fix(button): corrige focus ring de laranja para neutro
docs(readme): atualiza guia de uso
config(brand): adiciona logos QUARKS
```

### **Changelog:**
Sempre atualizar `/DS_CHANGELOG.md` após cada mudança aprovada

---

## ✅ **REGRA DE OURO**

```
🚨 QUANDO EM DÚVIDA, PERGUNTE! 🚨

Melhor perguntar 10 vezes do que errar 1 vez.
```

---

**Este documento é a LEI do projeto.**
**Toda IA que trabalhar neste projeto DEVE seguir estas regras.**

---

## 🔄 **SISTEMA DE PROPAGAÇÃO AUTOMÁTICA**

### **Como funciona:**

Quando você aprova uma mudança em uma página, a IA AUTOMATICAMENTE:

1. **Identifica padrões similares** em outras páginas
2. **Sugere aplicar a mesma mudança** nas próximas revisões
3. **Aprende com suas aprovações** para sugerir melhor

**Exemplo:**

```
Página: TypographyPage
Mudança aprovada: Criar /config/typography.config.ts

↓ IA identifica padrões

Próxima página: ColorsPage
Sugestão automática: Criar /config/colors.config.ts (mesmo padrão)
```

### **Tipos de propagação:**

#### **1. Propagação de Estrutura**
```
Aprovado em Typography: Criar config separado
→ Sugerir em Colors: Criar config separado
→ Sugerir em Spacing: Criar config separado
```

#### **2. Propagação de Padrões**
```
Aprovado em Button: Focus ring neutro (não laranja)
→ Aplicar em Input: Focus ring neutro
→ Aplicar em Select: Focus ring neutro
→ Aplicar em TODOS componentes com foco
```

#### **3. Propagação de Decisões de Design**
```
Aprovado: Border radius lg (8px) para Cards
→ Sugerir: Border radius lg (8px) para Inputs
→ Sugerir: Border radius lg (8px) para Dialogs
```

### **Controle do usuário:**

```
Quando IA sugerir propagação:

[ 1 ] ✅ PROPAGAR TUDO - aplicar em todas páginas similares
[ 2 ] 🎯 PROPAGAR SELETIVO - escolher onde aplicar
[ 3 ] ❌ NÃO PROPAGAR - apenas esta página
```

---

## 🤖 **NOVO: EDITOR COM IA**

### **Features implementadas:**

1. **Modo Edição** (botão flutuante)
   - Ativar/desativar edição inline
   - Selecionar qualquer elemento
   - Preview em tempo real

2. **Chat IA Contextual**
   - Perguntar sobre qualquer decisão
   - Sugestões baseadas em DS de referência
   - Aplicar mudanças via chat

3. **Histórico de Versões**
   - Todas mudanças salvas
   - Restaurar versão anterior
   - Export/Import JSON

4. **Salvar/Reverter**
   - Salvar todas mudanças de uma vez
   - Cancelar antes de salvar
   - Download automático de backup

### **Como usar:**

```
1. Abrir qualquer página (ex: TypographyPage)
2. Clicar no botão flutuante (canto direito)
3. Ativar "Modo Edição"
4. Clicar em elemento para editar
5. Chat IA abre automaticamente
6. Perguntar: "Como devo mudar isso?"
7. IA sugere + referências
8. Aplicar mudança
9. Salvar tudo
10. Histórico mantém versões
```

---

## 📦 **NOVOS ARQUIVOS CRIADOS**

### **Documentação:**
```
/DS_TECH_STACK.md           ← Stack completa (React, Next.js, etc)
/DS_MISSING_COMPONENTS.md   ← 46 componentes faltando + priorização
/DS_SIMPLE_GUIDE.md         ← Guia simplificado (3 min)
```

### **Componentes:**
```
/components/DSPageEditor.tsx ← Editor inline com IA
```

### **Próximos:**
```
/config/typography.config.ts  ← Criar quando aprovar Typography
/config/colors.config.ts      ← Criar quando aprovar Colors
/config/spacing.config.ts     ← Criar quando aprovar Spacing
... (mais configs conforme necessário)
```

---

## 📊 **COMPONENTES FALTANTES (46)**

Analisamos o DS completo e identificamos **46 componentes faltando**:

### **Prioridade ALTA (15):**
- DatePicker, PhoneInput, CurrencyInput
- Autocomplete/Combobox, RichTextEditor
- Sidebar, Navbar
- DataTable (features avançadas)
- Stat/Metric Card
- ... (ver /DS_MISSING_COMPONENTS.md)

### **Prioridade MÉDIA (19):**
- SearchInput, TimePicker, OTPInput
- EmptyState, Sheet/Drawer, Popover
- Timeline, Carousel
- ... (ver documento completo)

### **Prioridade BAIXA (12):**
- ColorPicker, CodeEditor, Rating
- Calendar, KanbanBoard, TreeView
- ... (nice to have)

**Próximos sprints:** Implementar em ordem de prioridade

---

## 🚀 **STACK TECNOLÓGICA ATUALIZADA**

### **Framework:**
- React 18+ (Server Components)
- Next.js 14+ (App Router) - Recomendado para migração
- TypeScript 5

### **Styling:**
- Tailwind v4 (CSS-first, design tokens nativos)
- Radix UI (primitives acessíveis)

### **Animation:**
- Motion (Framer Motion v11)

### **Forms:**
- React Hook Form + Zod

### **Charts:**
- Recharts, Tremor

### **Tables:**
- TanStack Table (headless)

### **State:**
- Zustand (client)
- TanStack Query (server)

### **Utilities:**
- class-variance-authority (variants)
- tailwind-merge (merge classes)

**Ver documentação completa:** `/DS_TECH_STACK.md`

---

## 📞 **PRÓXIMA AÇÃO**

Agora vamos revisar **TypographyPage** seguindo este processo:

1. ✅ Analiso página atual
2. ✅ Mostro proposta
3. ⏳ **Você aprova/ajusta/rejeita** ← AGUARDANDO
4. ⏳ Implemento (se aprovado)
5. ⏳ Valido resultado
6. ⏳ **IA sugere propagação para próximas páginas** ← NOVO
7. ⏳ Próxima página

**Status:** Aguardando sua aprovação em `/TYPOGRAPHY_REVIEW.md`

**Opções:**
- Digite **1** para APROVAR tudo
- Digite **2** para AJUSTAR antes
- Digite **3** para REJEITAR

**Ou use o Editor IA:** Ative modo edição e pergunte no chat!
