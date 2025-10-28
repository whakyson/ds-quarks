# 📄 REVISÃO: TYPOGRAPHYPAGE

## 📊 ANÁLISE ATUAL

### ✅ **O QUE ESTÁ CORRETO:**

1. **Fonte Inter** ✅
   - Mesma do Banco Inter, GitHub, Vercel
   - Excelente legibilidade
   - Suporte a pesos variáveis (100-900)

2. **Escala de tamanhos** ✅
   - 12px até 72px
   - Baseada em Material Design 3
   - Tokens CSS bem definidos

3. **Pesos de fonte** ✅
   - 400 (normal), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
   - Hierarquia clara
   - Segue Banco Inter + Material 3

4. **Line-height** ✅
   - 1.0 (none) até 1.6 (loose)
   - Contextos bem definidos
   - Otimizado para leitura

5. **Letter-spacing** ✅
   - tight, normal, wide
   - Aplicações corretas

---

### ❌ **PROBLEMAS ENCONTRADOS:**

#### 1. **FALTA ARQUIVO DE CONFIG CENTRALIZADO**
```
❌ NÃO EXISTE: /config/typography.config.ts
✅ DEVERIA TER: Configuração centralizada como brand.config.ts
```

**Por quê?**
- Atualmente tipografia está em `/styles/globals.css`
- Difícil importar em componentes React/TypeScript
- Não segue padrão de `/config` criado
- Não permite propagação automática

#### 2. **INCONSISTÊNCIA COM /config/brand.config.ts**
```
❌ brand.config.ts menciona tipografia mas não tem detalhes
✅ DEVERIA TER: typography.config.ts completo
```

#### 3. **FALTA DOCUMENTAÇÃO DE QUANDO USAR**
```
⚠️ Página mostra os tokens mas não explica QUANDO usar cada um
```

**Exemplo:**
- Quando usar H1 vs H2?
- Quando usar font-weight 500 vs 600?
- Qual line-height para cada contexto?

#### 4. **FALTA INTEGRAÇÃO COM COMPONENTES**
```
⚠️ Componentes não estão usando esses tokens
⚠️ Alguns usam classes Tailwind (text-xl, font-bold)
⚠️ Outros usam inline styles
```

---

## 💡 PROPOSTA DE MUDANÇAS

### **MUDANÇA #1: Criar /config/typography.config.ts**

**CRIAR NOVO ARQUIVO:**
```typescript
/config/typography.config.ts

export const typographyConfig = {
  // Font families
  fontFamily: {
    sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: 'Inter, sans-serif',
    mono: 'JetBrains Mono, "Courier New", monospace',
  },

  // Font sizes (mesma escala atual)
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
    '6xl': '3.75rem', // 60px
    '7xl': '4.5rem',  // 72px
  },

  // Font weights
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  // Line heights
  lineHeight: {
    none: 1.0,
    tight: 1.2,
    snug: 1.3,
    normal: 1.4,
    relaxed: 1.5,
    loose: 1.6,
  },

  // Letter spacing
  letterSpacing: {
    tight: '-0.02em',
    normal: '0em',
    wide: '0.01em',
  },

  // NOVO: Semantic styles (quando usar cada um)
  semanticStyles: {
    h1: {
      fontSize: '3rem',        // 5xl
      fontWeight: 600,         // semibold
      lineHeight: 1.2,         // tight
      letterSpacing: '-0.02em',// tight
      usage: 'Título principal da página (apenas 1 por página)',
    },
    h2: {
      fontSize: '2.25rem',     // 4xl
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      usage: 'Seções principais',
    },
    h3: {
      fontSize: '1.5rem',      // 2xl
      fontWeight: 600,
      lineHeight: 1.3,
      usage: 'Subseções',
    },
    h4: {
      fontSize: '1.25rem',     // xl
      fontWeight: 500,
      lineHeight: 1.4,
      usage: 'Títulos menores',
    },
    h5: {
      fontSize: '1.125rem',    // lg
      fontWeight: 500,
      lineHeight: 1.4,
      usage: 'Labels grandes',
    },
    h6: {
      fontSize: '1rem',        // base
      fontWeight: 500,
      lineHeight: 1.4,
      usage: 'Labels',
    },
    body: {
      fontSize: '1rem',        // base
      fontWeight: 400,
      lineHeight: 1.5,
      usage: 'Corpo de texto padrão',
    },
    caption: {
      fontSize: '0.875rem',    // sm
      fontWeight: 400,
      lineHeight: 1.4,
      usage: 'Textos secundários, legendas',
    },
    helper: {
      fontSize: '0.75rem',     // xs
      fontWeight: 400,
      lineHeight: 1.3,
      usage: 'Helper text, tooltips',
    },
    code: {
      fontSize: '0.875rem',    // sm
      fontWeight: 400,
      lineHeight: 1.6,
      fontFamily: 'JetBrains Mono, monospace',
      usage: 'Código, dados técnicos',
    },
  },

  // Referências
  references: {
    primary: 'Banco Inter',
    secondary: 'Material Design 3',
    tertiary: 'GitHub Primer',
  },
} as const;

export default typographyConfig;
```

**REFERÊNCIA:** Material Design 3 Type Scale + Banco Inter

**IMPACTO:** 
- Componentes poderão importar: `import { typographyConfig } from '../config'`
- Centraliza TODA tipografia
- Facilita manutenção

**JUSTIFICATIVA:**
- Segue padrão de `/config` já criado
- Permite propagação automática
- TypeScript type-safe
- Documentação como código

---

### **MUDANÇA #2: Atualizar /config/brand.config.ts**

**ANTES:**
```typescript
typography: {
  fontFamily: {
    primary: 'Inter, system-ui, -apple-system, sans-serif',
    fallback: '...',
  },
  // Informações básicas apenas
}
```

**DEPOIS:**
```typescript
import { typographyConfig } from './typography.config';

typography: {
  ...typographyConfig,  // Herda tudo de typography.config.ts
  // Adiciona informações específicas da marca
}
```

---

### **MUDANÇA #3: Atualizar TypographyPage.tsx**

**ADICIONAR seção:**

```tsx
{/* NOVO: Quando Usar */}
<Section
  title="Quando Usar - Guia Prático"
  description="Referência rápida de quando aplicar cada estilo tipográfico."
>
  <div className="grid md:grid-cols-2 gap-4">
    {Object.entries(typographyConfig.semanticStyles).map(([key, style]) => (
      <div key={key} className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
        <h4 className="font-medium mb-2">{key.toUpperCase()}</h4>
        <p className="text-sm text-[hsl(var(--text-label))] mb-3">
          {style.usage}
        </p>
        <div className="space-y-1 text-xs font-mono">
          <div>Size: {style.fontSize}</div>
          <div>Weight: {style.fontWeight}</div>
          <div>Line-height: {style.lineHeight}</div>
        </div>
      </div>
    ))}
  </div>
</Section>
```

---

### **MUDANÇA #4: Criar helper functions**

**ADICIONAR em /config/typography.config.ts:**

```typescript
/**
 * Obtém estilo tipográfico semântico
 */
export const getTypographyStyle = (element: keyof typeof typographyConfig.semanticStyles) => {
  return typographyConfig.semanticStyles[element];
};

/**
 * Valida se tamanho de fonte está na escala
 */
export const isValidFontSize = (size: string) => {
  return Object.values(typographyConfig.fontSize).includes(size);
};
```

---

## 📊 COMPARAÇÃO COM DESIGN SYSTEMS

### **Banco Inter**
✅ Usa Inter
✅ Escala similar (12-72px)
✅ Pesos 400, 500, 600, 700
📚 **Aplicar:** Semantic styles (H1-H6 definidos)

### **Material Design 3**
✅ Type scale baseado em Material
✅ Line-heights otimizados
✅ Letter-spacing em displays
📚 **Aplicar:** Role-based typography (display, headline, title, body, label)

### **GitHub Primer**
✅ Inter como fonte principal
✅ Config centralizado em JS/TS
📚 **Aplicar:** Exportar como objeto TypeScript

---

## 🎯 APROVAÇÃO NECESSÁRIA

Escolha UMA opção:

### **[ 1 ] ✅ APROVAR TUDO**
- Criar `/config/typography.config.ts` completo
- Atualizar `/config/brand.config.ts`
- Adicionar seção "Quando Usar" em TypographyPage
- Criar helper functions

### **[ 2 ] 🔧 AJUSTAR**
Quero modificar:
- [ ] Estrutura do typography.config.ts
- [ ] Semantic styles (H1-H6)
- [ ] Helper functions
- [ ] Outro: _________________

### **[ 3 ] ❌ REJEITAR**
Não fazer nada, manter como está

---

## 📝 O QUE SERÁ FEITO SE APROVAR:

1. **Criar** `/config/typography.config.ts` (novo arquivo)
2. **Atualizar** `/config/brand.config.ts` (import do typography)
3. **Atualizar** `/config/index.ts` (export typography)
4. **Atualizar** `TypographyPage.tsx` (seção "Quando Usar")
5. **Atualizar** `DS_CHANGELOG.md` (registro da mudança)
6. **Validar** visualmente

---

**Digite o número da sua escolha: ___**

Se escolher [ 2 ], explique o que quer ajustar.
