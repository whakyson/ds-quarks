# 📖 GUIA SIMPLIFICADO - DESIGN SYSTEM QUARKS

> **Para quem tem pressa**: Versão resumida e direta ao ponto

---

## 🎯 **O QUE É ISSO?**

Um **Design System completo** para a QUARKS +Energia que:
- ✅ Centraliza TODAS as decisões de design
- ✅ 1 mudança → Atualiza TUDO automaticamente
- ✅ Componentes prontos para copiar/colar
- ✅ Funciona em qualquer projeto (CRM, Site, App)

---

## 🚀 **COMEÇAR RÁPIDO (3 minutos)**

### **1. Abrir o Config Manager**
```
1. Abrir app
2. Clicar em "Gerenciador de Config" no menu
3. Ver todas as configurações visuais
```

### **2. Editar algo**
```
1. Ativar botão "Modo Edição" (canto inferior direito)
2. Clicar em qualquer elemento
3. Chat IA aparece
4. Dizer o que quer mudar
5. Salvar
```

### **3. Copiar componente**
```
1. Ir em "Componentes" → escolher um (ex: Button)
2. Ver exemplos
3. Copiar código
4. Colar no seu projeto
```

---

## 📁 **ARQUIVOS IMPORTANTES**

```
/config/
  ├── brand.config.ts        ← Cores, logos, identidade QUARKS
  ├── components.config.ts   ← Botões, inputs, cards, etc
  └── index.ts               ← Importar daqui

/components/
  ├── DesignSystem*.tsx      ← 26 componentes prontos
  └── DSPageEditor.tsx       ← Editor com IA ✨ NOVO

/foundation/
  ├── TypographyPage.tsx     ← Fontes e tamanhos
  ├── ColorsPage.tsx         ← Paleta de cores
  └── ...

/*.md
  ├── DS_SIMPLE_GUIDE.md     ← Você está aqui
  ├── DS_TECH_STACK.md       ← Stack tecnológica
  ├── DS_MISSING_COMPONENTS. ← 46 componentes faltando
  └── DS_PROJECT_RULES.md    ← Regras do projeto
```

---

## 🎨 **CONFIGURAÇÕES PRINCIPAIS**

### **Cores**
```
Laranja QUARKS: var(--action-primary)
Neutro: Cinza escala 50-900
Success: Verde
Error: Vermelho
```

### **Tipografia**
```
Fonte: Inter
Tamanhos: 12px até 72px
Pesos: 400, 500, 600, 700, 800
```

### **Espaçamento**
```
Grid 8px: 4, 8, 12, 16, 24, 32, 48, 64px
```

### **Border Radius**
```
Botões: rounded-full (pílula)
Cards/Inputs: rounded-lg (8px)
Checkbox: rounded-md (6px)
```

### **Focus States**
```
NÃO usar laranja
Usar cinza neutro (sutil)
```

---

## 💡 **COMO FAZER...**

### **Mudar cor primária**
```typescript
// /config/brand.config.ts
colors: {
  primary: {
    main: 'var(--action-primary)', // ← MUDAR AQUI
  }
}

// Salvar → TODOS botões/links atualizam ✅
```

### **Criar novo componente**
```tsx
// /components/MeuComponente.tsx
import { buttonConfig } from '../config';

export function MeuComponente() {
  return (
    <button className="rounded-full"> {/* usa buttonConfig.radius */}
      Click me
    </button>
  );
}
```

### **Usar Chat IA**
```
1. Ativar "Modo Edição"
2. Clicar no ícone de chat
3. Perguntar: "Como mudar padding do botão?"
4. IA responde e aplica mudança (se aprovado)
```

### **Ver histórico de mudanças**
```
1. Modo Edição ativado
2. Clicar no ícone de histórico
3. Ver todas mudanças salvas
4. Restaurar versão anterior (se quiser)
```

---

## 🔄 **PROPAGAÇÃO AUTOMÁTICA**

```
┌─────────────────────────┐
│ Muda em 1 lugar         │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Atualiza TUDO           │
│ • 26 componentes        │
│ • Documentação          │
│ • Specimens             │
│ • Patterns              │
└─────────────────────────┘
```

**Exemplo real:**
```
Mudou border-radius de Badge: full → lg
  ↓
TODOS badges do sistema atualizam ✅
Não precisa mudar 1 por 1
```

---

## 📊 **STATUS DO PROJETO**

### **✅ PRONTO (100%)**
- Configuração centralizada
- 26 componentes base
- Sistema de propagação
- Editor com IA
- Histórico de versões
- Documentação

### **⏳ EM ANDAMENTO (0%)**
- Revisão de fundamentos (Typography, Colors, etc)
- 46 componentes faltando
- Integração com Figma
- Next.js migration

### **📅 PLANEJADO**
- CRM QUARKS
- Proposta Interativa
- Site Institucional
- Landing Pages
- Portal do Cliente

---

## 🎯 **PRÓXIMOS PASSOS (Ordem)**

### **1. Revisar Fundamentos** ← VOCÊ ESTÁ AQUI
```
1. TypographyPage  ← PRÓXIMO
2. ColorsPage
3. SpacingPage
4. ElevationPage
5. RadiusPage
6. IconsPage
7. TokensPage
```

### **2. Adicionar Componentes Faltantes**
```
Sprint 1: DatePicker, PhoneInput, CurrencyInput, Autocomplete
Sprint 2: Sidebar, Navbar, EmptyState
Sprint 3: DataTable avançada, Stat Card
Sprint 4: Notification Center, Banner
```

### **3. Criar Aplicações**
```
1. CRM QUARKS
2. Proposta Interativa
3. Landing Page
4. Portal Cliente
```

---

## 🛠️ **FERRAMENTAS**

### **Config Manager** (Visual)
```
Menu → "Gerenciador de Config"
- Ver brand identity
- Ver componentes
- Preview light/dark
- Exportar JSON
```

### **Page Editor** (IA)
```
Botão flutuante (canto direito)
- Ativar modo edição
- Chat com IA
- Histórico de versões
- Salvar mudanças
```

### **Documentação**
```
Cada componente tem:
- Exemplos visuais
- Código para copiar
- Props table
- Variantes
- Melhores práticas
```

---

## 📚 **REFERÊNCIAS USADAS**

1. **Banco Inter** (Prioridade #1)
   - Botões rounded-full
   - Cor laranja
   - Minimalismo

2. **Material Design 3** (Prioridade #1)
   - Sistema de tokens
   - Focus states sutis
   - Acessibilidade

3. **Ant Design** (Prioridade #2)
   - Componentes enterprise
   - Tabelas avançadas

4. **Outros**: Orange DS, Polaris, Carbon, Fluent, Primer, Atlassian

---

## ❓ **PERGUNTAS FREQUENTES**

### **Como sei se uma mudança vai quebrar algo?**
→ Não vai quebrar! Sistema de propagação atualiza tudo automaticamente

### **Posso reverter mudanças?**
→ Sim! Histórico salva todas versões. Restaure quando quiser

### **Como usar em outro projeto?**
→ Copiar `/config` e `/components` → Importar → Pronto

### **Funciona com Next.js?**
→ Sim! Leia `/DS_TECH_STACK.md` para detalhes

### **E mobile?**
→ Sim! React Native compatível. Shared logic + platform-specific UI

### **Como integrar com Figma?**
→ Exportar tokens → Figma Tokens Plugin → Sync

---

## 🚨 **REGRAS IMPORTANTES**

### **NUNCA:**
❌ Mudar arquivos protegidos (`/components/ui/*`)
❌ Aplicar mudanças sem testar primeiro
❌ Usar classes Tailwind de tipografia (`text-xl`, `font-bold`) sem aprovação
❌ Deletar arquivos sem confirmação

### **SEMPRE:**
✅ Perguntar antes de fazer mudanças grandes
✅ Testar em 1 componente → Aprovar → Aplicar no resto
✅ Salvar no histórico
✅ Documentar decisões

---

## 📞 **PRECISA DE AJUDA?**

### **Chat IA (no app)**
```
Ativar modo edição → Clicar no chat
Perguntar qualquer coisa
```

### **Documentação Completa**
```
/DS_STRATEGIC_PLAN.md       ← Plano de 10 semanas
/DS_REVIEW_METHODOLOGY.md   ← Como revisar páginas
/DS_TECH_STACK.md           ← Stack tecnológica
/DS_MISSING_COMPONENTS.md   ← Componentes faltando
/DS_PROJECT_RULES.md        ← Regras do projeto
```

---

## ✅ **CHECKLIST RÁPIDO**

Antes de começar qualquer mudança:

- [ ] Li o `/DS_PROJECT_RULES.md`?
- [ ] Entendi o sistema de propagação?
- [ ] Tenho backup (histórico)?
- [ ] Testei em modo edição primeiro?
- [ ] Perguntei para IA se não tenho certeza?

---

**Dúvidas?** Ative o modo edição e pergunte no chat! 🤖

**Pronto para começar?** Vá para `/foundation/TypographyPage.tsx` 🚀
