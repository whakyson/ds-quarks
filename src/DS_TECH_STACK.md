# 🚀 STACK TECNOLÓGICA - DESIGN SYSTEM QUARKS

## 🎯 **OBJETIVO**

Garantir **máxima performance, escalabilidade e compatibilidade** com:
- ✅ React 18+ (Server Components)
- ✅ Next.js 14+ (App Router)
- ✅ Qualquer framework frontend (Vue, Angular, Svelte)
- ✅ Mobile (React Native)

---

## 📦 **STACK PRINCIPAL**

### **1. FRAMEWORK BASE**

```json
{
  "react": "^18.3.1",           // React 18 - Estável (ou 19 RC quando GA)
  "react-dom": "^18.3.1",
  "next": "^15.0.3",            // Next.js 15 - Turbopack estável, PPR
  "typescript": "^5.6.3"        // TypeScript 5.6 - Mais recente
}
```

**Por quê?**
- ✅ React 18.3.1: Estável, todos recursos modernos (Concurrent, Suspense, Server Components)
- ✅ Next.js 15: Turbopack estável, PPR, React 19 ready, melhor caching
- ✅ TypeScript 5.6: Melhor inferência de tipos, performance

**⚠️ Nota sobre React 19:**
- React 19 RC está disponível mas ainda não GA (General Availability)
- Aguardar versão final para produção crítica
- Next.js 15 já suporta React 19 RC

---

### **2. STYLING**

```json
{
  "tailwindcss": "^3.4.14",    // Tailwind v3 - ESTÁVEL (v4 ainda em alpha)
  "autoprefixer": "^10.4.20",
  "postcss": "^8.4.47"
}
```

**Tailwind v3.4 - RECOMENDADO:**
- ✅ Estável e maduro (produção-ready)
- ✅ Plugins funcionam 100%
- ✅ Documentação completa
- ✅ Design tokens via CSS vars (manual mas funciona)
- ✅ Usado por milhões de projetos

**⚠️ Sobre Tailwind v4:**
- v4 está em **alpha** (experimental)
- CSS-first, Oxide engine (10x faster), design tokens nativos
- **Não recomendado para produção** ainda
- Migrar quando versão estável for lançada

**Design Tokens com v3 (melhor prática):**
```css
/* styles/globals.css */
@layer base {
  :root {
    --font-sans: "Inter", sans-serif;
    --color-primary: 28 100% 50%; /* HSL */
    --radius-lg: 0.75rem;
  }
}

/* Usar em componentes */
.btn {
  font-family: var(--font-sans);
  background: hsl(var(--color-primary));
  border-radius: var(--radius-lg);
}
```

---

### **3. UI PRIMITIVES (Headless)**

```json
{
  "@radix-ui/react-accordion": "^1.2.0",
  "@radix-ui/react-alert-dialog": "^1.1.0",
  "@radix-ui/react-dialog": "^1.1.0",
  "@radix-ui/react-dropdown-menu": "^2.1.0",
  "@radix-ui/react-select": "^2.1.0",
  "@radix-ui/react-tabs": "^1.1.0",
  "@radix-ui/react-tooltip": "^1.1.0",
  "@radix-ui/react-popover": "^1.1.0",
  "@radix-ui/react-slider": "^1.2.0",
  "@radix-ui/react-switch": "^1.1.0",
  "@radix-ui/react-checkbox": "^1.1.0",
  "@radix-ui/react-radio-group": "^1.2.0"
}
```

**Por quê Radix UI?**
- ✅ **Acessibilidade AAA** - WCAG compliance built-in
- ✅ **Unstyled** - Total controle de design
- ✅ **Composable** - APIs consistentes
- ✅ **Keyboard navigation** - Foco, setas, escape
- ✅ **Screen reader** - ARIA labels automáticos
- ✅ **TypeScript native** - Type-safe

**Usado por:**
- Vercel
- GitHub
- Linear
- Cal.com
- shadcn/ui

---

### **4. ANIMATION**

```json
{
  "motion": "^11.0.0",          // Framer Motion (nova marca)
  "react-spring": "^9.7.4"      // Animações baseadas em física (alternativa)
}
```

**Motion (Framer Motion v11):**
- ✅ Layout animations
- ✅ Gesture recognition
- ✅ SVG animations
- ✅ Scroll-triggered animations
- ✅ Shared layout transitions
- ✅ Server component compatible

**Exemplo:**
```tsx
import { motion } from "motion/react";

<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
>
  Click me
</motion.button>
```

---

### **5. ICONS**

```json
{
  "lucide-react": "^0.445.0",   // 1400+ ícones, tree-shakeable
  "@radix-ui/react-icons": "^1.3.0"
}
```

**Por quê Lucide?**
- ✅ Fork do Feather Icons (mantido ativamente)
- ✅ Tree-shakeable (bundle pequeno)
- ✅ Consistente com design moderno
- ✅ Customizável (size, color, strokeWidth)

---

### **6. FORMS**

```json
{
  "react-hook-form": "^7.53.2",     // Performance, validação
  "zod": "^3.23.8",                 // Schema validation
  "@hookform/resolvers": "^3.9.1"   // Zod integration
}
```

**React Hook Form + Zod:**
- ✅ Minimal re-renders
- ✅ TypeScript type inference
- ✅ Built-in validation
- ✅ Error handling
- ✅ Usado por: shadcn/ui, Vercel, GitHub

**Exemplo:**
```tsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const { register, handleSubmit } = useForm({
  resolver: zodResolver(schema),
});
```

---

### **7. CHARTS & DATA VIZ**

```json
{
  "recharts": "^2.12.0",        // React charts - declarativo
  "@tremor/react": "^3.17.0",   // Dashboard components
  "d3": "^7.9.0"                // Viz avançadas (quando necessário)
}
```

**Recharts:**
- ✅ Built on D3
- ✅ Composable components
- ✅ Responsive
- ✅ TypeScript support

---

### **8. TABLES**

```json
{
  "@tanstack/react-table": "^8.20.0" // Headless table engine
}
```

**TanStack Table:**
- ✅ Headless (total controle de UI)
- ✅ Sorting, filtering, pagination
- ✅ Column resizing, reordering
- ✅ Virtual scrolling (performance)
- ✅ Server-side data

---

### **9. DRAG & DROP**

```json
{
  "@dnd-kit/core": "^6.3.1",
  "@dnd-kit/sortable": "^9.0.0",
  "@dnd-kit/utilities": "^3.2.2"
}
```

**dnd-kit:**
- ✅ Acessível (keyboard, screen reader)
- ✅ Performance (CSS transforms)
- ✅ Modular
- ✅ Multi-touch

---

### **10. DATE & TIME**

```json
{
  "date-fns": "^4.1.0",         // ✅ v4 lançado! Melhor ESM, tree-shaking
  "react-day-picker": "^9.4.3"  // ✅ v9 - Melhor acessibilidade
}
```

**Por quê date-fns v4?**
- ✅ Tree-shakeable (vs Moment.js)
- ✅ Immutable
- ✅ TypeScript native
- ✅ i18n support
- ✅ **v4: Melhor ESM, performance, TypeScript**

---

### **11. UTILITIES**

```json
{
  "clsx": "^2.1.1",             // Conditional classnames
  "tailwind-merge": "^2.5.0",   // Merge Tailwind classes
  "class-variance-authority": "^0.7.0" // Component variants
}
```

**CVA (Class Variance Authority):**
```tsx
import { cva } from "class-variance-authority";

const button = cva("rounded-full font-medium", {
  variants: {
    intent: {
      primary: "bg-orange-500 text-[hsl(var(--text-on-primary))]",
      secondary: "bg-gray-200 text-gray-900",
    },
    size: {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "md",
  },
});

<button className={button({ intent: "primary", size: "sm" })} />
```

---

### **12. STATE MANAGEMENT**

```json
{
  "zustand": "^5.0.2",              // ✅ v5 - Melhor TypeScript, performance
  "@tanstack/react-query": "^5.59.20" // Server state (cache, sync)
}
```

**Zustand v5:**
- ✅ Minimal boilerplate
- ✅ No providers
- ✅ TypeScript native melhorado
- ✅ DevTools
- ✅ **v5: Melhor performance, types**

**TanStack Query:**
- ✅ Caching automático
- ✅ Background refetching
- ✅ Optimistic updates
- ✅ Server state sync

---

### **13. TESTING**

```json
{
  "vitest": "^2.0.0",           // Unit tests (mais rápido que Jest)
  "@testing-library/react": "^16.0.0",
  "@testing-library/jest-dom": "^6.5.0",
  "playwright": "^1.47.0"       // E2E tests
}
```

---

### **14. DESIGN TOKENS**

```json
{
  "style-dictionary": "^4.0.0"  // Exporta tokens para múltiplas plataformas
}
```

**Style Dictionary:**
- ✅ Exporta para: CSS, SCSS, JS, JSON, iOS, Android
- ✅ Usado por: Amazon, Adobe, Salesforce
- ✅ Integra com Figma Tokens Plugin

---

### **15. LINTING & FORMATTING**

```json
{
  "eslint": "^9.0.0",
  "prettier": "^3.3.0",
  "prettier-plugin-tailwindcss": "^0.6.0"
}
```

---

## 🔧 **OTIMIZAÇÕES NEXT.JS 15**

### **App Router (Server Components)**
```tsx
// app/page.tsx - Server Component (default)
export default async function Page() {
  const data = await fetchData(); // Server-side
  return <ClientComponent data={data} />;
}

// components/ClientComponent.tsx
'use client'; // Client Component
import { useState } from 'react';
```

### **Partial Prerendering (PPR) - ESTÁVEL**
```tsx
export const experimental_ppr = true; // Next.js 15 - Agora estável!

// Combina static + dynamic
<Suspense fallback={<Skeleton />}>
  <DynamicContent />
</Suspense>
```

### **⚠️ Breaking Changes Next.js 15**
```tsx
// cookies, headers, params agora são ASYNC
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = await cookies(); // ← AWAIT necessário
  const token = cookieStore.get('token');
}

// fetch() NÃO é mais cached por padrão
fetch('...') // Not cached
fetch('...', { cache: 'force-cache' }) // Cached (opt-in)
```

### **Image Optimization**
```tsx
import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1920}
  height={1080}
  priority
  placeholder="blur"
/>
```

### **Font Optimization**
```tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
```

### **Bundle Analyzer**
```json
{
  "@next/bundle-analyzer": "^14.2.0"
}
```

---

## 📱 **COMPATIBILIDADE**

### **React Native (Mobile)**
```json
{
  "react-native": "^0.75.0",
  "react-native-reanimated": "^3.15.0",
  "react-native-gesture-handler": "^2.18.0"
}
```

**Strategy:**
- Shared logic (`/hooks`, `/utils`)
- Platform-specific UI (`/components/web`, `/components/native`)
- Tokens compartilhados

### **Vue/Angular (Web Components)**
```tsx
// Exportar como Web Components
import { createWebComponent } from '@lit/react';

const QuarksButton = createWebComponent(DesignSystemButton);
```

---

## 🎨 **FIGMA INTEGRATION**

```json
{
  "@figma/plugin-typings": "^1.98.0",
  "figma-api": "^1.11.0"
}
```

**Plugins recomendados:**
- Figma Tokens (sync tokens)
- Design Tokens (export/import)
- Dev Mode (inspect → code)

---

## 📦 **MONOREPO (Futuro)**

```json
{
  "turborepo": "^2.0.0",        // Build system
  "pnpm": "^9.0.0"              // Package manager
}
```

**Estrutura:**
```
packages/
  ├── ui/                # Design System
  ├── tokens/            # Design tokens
  ├── hooks/             # Shared hooks
  ├── utils/             # Utilities
  └── docs/              # Documentação
apps/
  ├── crm/               # CRM QUARKS
  ├── landing/           # Landing page
  ├── portal/            # Portal cliente
  └── docs/              # Storybook
```

---

## 📊 **PERFORMANCE TARGETS**

```
Lighthouse Score (min):
  Performance: 95+
  Accessibility: 100
  Best Practices: 95+
  SEO: 100

Core Web Vitals:
  LCP (Largest Contentful Paint): < 2.5s
  FID (First Input Delay): < 100ms
  CLS (Cumulative Layout Shift): < 0.1

Bundle Size:
  Initial JS: < 100KB (gzipped)
  CSS: < 20KB (gzipped)
  Per page: < 200KB (gzipped)
```

---

## 🔐 **SECURITY**

```json
{
  "helmet": "^7.1.0",           // Security headers
  "cors": "^2.8.5",
  "rate-limit": "^3.0.0"
}
```

---

## 📝 **DOCUMENTAÇÃO**

```json
{
  "storybook": "^8.0.0",        // Component playground
  "typedoc": "^0.26.0",         // API docs
  "@storybook/addon-a11y": "^8.0.0"
}
```

---

## ✅ **MIGRATION PATH**

### **Fase 1: Atual (Vite + React)**
- ✅ Funciona localmente
- ✅ Prototipagem rápida

### **Fase 2: Next.js 14 (Recomendado)**
- Migrar para App Router
- Server Components
- Image/Font optimization
- Deploy Vercel

### **Fase 3: Monorepo (Escala)**
- Turborepo
- Multiple apps
- Shared packages

---

## 🎯 **PRÓXIMAS AÇÕES**

1. **Atualizar package.json** com stack completo
2. **Migrar para Next.js 14** (se aprovado)
3. **Setup Turborepo** (quando escalar)
4. **Integrar Figma Tokens**
5. **Setup Storybook**

**Você aprova esta stack?** (Sim/Ajustar/Não)

