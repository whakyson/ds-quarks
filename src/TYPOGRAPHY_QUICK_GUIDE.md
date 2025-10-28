# ⚡ Guia Rápido - Sistema de Tipografia
## QUARKS +Energia Design System

---

## 🎯 Uso Básico - 3 Maneiras

### 1️⃣ Classes Semânticas (RECOMENDADO)
```tsx
// Headings
<h1 className="text-h1">Título Principal</h1>
<h2 className="text-h2">Título de Seção</h2>
<h3 className="text-h3">Subtítulo</h3>
<h4 className="text-h4">Título de Card</h4>

// Body
<p className="text-body">Parágrafo normal</p>
<p className="text-body-lg">Parágrafo introdutório</p>
<p className="text-body-sm">Conteúdo secundário</p>

// Labels
<label className="text-label-lg">Nome do campo</label>
<button className="text-label">Clique aqui</button>
<span className="text-label-sm">NOVO</span>

// Captions
<span className="text-caption-lg">Helper text</span>
<span className="text-caption">Timestamp</span>
<span className="text-overline">CATEGORIA</span>
```

### 2️⃣ Tokens CSS Diretos
```tsx
<div style={{
  fontSize: 'var(--font-size-2xl)',
  fontWeight: 'var(--font-weight-semibold)',
  lineHeight: 'var(--line-height-heading)',
  color: 'hsl(var(--text-heading))'
}}>
  Custom element
</div>
```

### 3️⃣ Classes Tailwind + Tokens
```tsx
<p className="text-[hsl(var(--text-body))]">
  Texto com cor de token
</p>
```

---

## 🎨 Cores de Texto - Quando Usar

| Token | Quando Usar | Exemplo |
|-------|-------------|---------|
| `--text-heading` | Títulos H1-H6 | `<h1 className="text-[hsl(var(--text-heading))]">` |
| `--text-body` | Corpo de texto, parágrafos | `<p className="text-body">` |
| `--text-subheading` | Subtítulos, H5-H6 | `<h5 className="text-h5">` (já aplica a cor) |
| `--text-label` | Labels, navegação, tabs | `<label className="text-label">` |
| `--text-caption` | Timestamps, metadados | `<span className="text-caption">` |
| `--text-muted` | Texto desenfatizado >18px | `<span className="text-muted">` |
| `--text-placeholder` | Placeholders de input | `placeholder:text-[hsl(var(--text-placeholder))]` |
| `--text-link` | Links e ações | `<a className="text-link">` |
| `--text-error` | Mensagens de erro | `<span className="text-error">` |

---

## 📐 Decision Tree - Qual Estilo Usar?

```
┌─ É um título? 
│  ├─ Sim → Landing page/Hero? → .text-display-lg/md/sm
│  └─ Sim → App/Dashboard? → .text-h1 até .text-h6
│
├─ É corpo de texto?
│  ├─ Introdução destacada? → .text-body-lg
│  ├─ Parágrafo normal? → .text-body
│  └─ Texto secundário? → .text-body-sm
│
├─ É elemento de UI?
│  ├─ Label de form? → .text-label-lg
│  ├─ Botão/Tab? → .text-label
│  └─ Badge/Tag? → .text-label-sm
│
└─ É informação auxiliar?
   ├─ Helper text? → .text-caption-lg
   ├─ Timestamp? → .text-caption
   └─ Categoria? → .text-overline
```

---

## 📦 Por Componente

### 🔲 Formulário
```tsx
<div>
  <label className="text-label-lg">Email</label>
  <input 
    className="text-body placeholder:text-[hsl(var(--text-placeholder))]"
    placeholder="seu@email.com"
  />
  <p className="text-caption-lg text-[hsl(var(--text-caption))]">
    Nunca compartilharemos seu email
  </p>
  <p className="text-caption-lg text-error">
    Email inválido
  </p>
</div>
```

### 🃏 Card
```tsx
<div className="card">
  <h3 className="text-h4">Título do Card</h3>
  <p className="text-body-sm text-[hsl(var(--text-caption))]">
    Subtítulo ou descrição
  </p>
  <p className="text-body">
    Conteúdo principal do card com informações relevantes.
  </p>
  <span className="text-caption text-[hsl(var(--text-caption))]">
    Atualizado há 5 minutos
  </span>
</div>
```

### 🧭 Navegação
```tsx
<nav>
  <a className="text-label">Dashboard</a>
  <a className="text-label">Relatórios</a>
  <a className="text-label">Configurações</a>
</nav>
```

### 📊 Dashboard Widget
```tsx
<div className="widget">
  <span className="text-overline">HOJE</span>
  <h3 className="text-h4">Geração Solar</h3>
  <p className="text-display-sm">1,247 kWh</p>
  <span className="text-caption text-[hsl(var(--text-caption))]">
    +12% vs ontem
  </span>
</div>
```

### 📋 Tabela
```tsx
<table>
  <thead>
    <tr>
      <th className="text-label">Cliente</th>
      <th className="text-label">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="text-body-sm">João Silva</td>
      <td>
        <span className="text-label-sm">ATIVO</span>
      </td>
    </tr>
  </tbody>
</table>
```

---

## ✅ Checklist de Qualidade

Antes de publicar, verifique:

- [ ] Títulos usam `.text-h1` até `.text-h6` (não tamanhos arbitrários)
- [ ] Corpo de texto usa `.text-body` ou variações
- [ ] Labels de formulário usam `.text-label-lg`
- [ ] Captions usam `.text-caption` ou `.text-caption-lg`
- [ ] Links usam `.text-link` (com underline)
- [ ] Contraste mínimo 4.5:1 para texto <18px
- [ ] Contraste mínimo 3:1 para texto ≥18px
- [ ] Não usar `--text-muted` em texto pequeno (<18px)
- [ ] Não usar `--text-disabled` fora de estados desabilitados
- [ ] Hierarquia lógica (não pular níveis: H1 → H3 ❌)

---

## 🚫 Evite

```tsx
// ❌ Tamanhos arbitrários
<h1 className="text-3xl">Título</h1>

// ❌ Cores hardcoded
<p className="text-gray-700">Texto</p>

// ❌ Pular hierarquia
<h1>Título</h1>
<h4>Subtítulo</h4>  // Deveria ser H2

// ❌ Peso muito pesado
<p className="font-extrabold">Parágrafo</p>

// ❌ Texto muted pequeno
<span className="text-xs text-muted">Crítico</span>  // Contraste ruim!
```

---

## ✅ Prefira

```tsx
// ✅ Classes semânticas
<h1 className="text-h1">Título</h1>

// ✅ Tokens de cor
<p className="text-body">Texto</p>

// ✅ Hierarquia correta
<h1>Título</h1>
<h2>Subtítulo</h2>

// ✅ Peso adequado
<p className="text-body">Parágrafo</p>

// ✅ Contraste adequado
<span className="text-caption">Informação</span>
```

---

## 🎨 Combinações Comuns

### Hero Section
```tsx
<div>
  <span className="text-overline">NOVO PRODUTO</span>
  <h1 className="text-display-lg">Energia do Futuro</h1>
  <p className="text-body-lg text-[hsl(var(--text-caption))]">
    Tecnologia sustentável para sua casa ou empresa
  </p>
</div>
```

### Página de App
```tsx
<div>
  <h1 className="text-h1">Dashboard</h1>
  <p className="text-body text-[hsl(var(--text-caption))]">
    Visão geral do seu consumo de energia
  </p>
</div>
```

### Card de Produto
```tsx
<div>
  <span className="text-label-sm">DESTAQUE</span>
  <h3 className="text-h3">Painel Solar 550W</h3>
  <p className="text-body">
    Alta eficiência com garantia de 25 anos
  </p>
  <div className="text-display-sm">R$ 1.499</div>
  <span className="text-caption text-muted line-through">
    R$ 1.999
  </span>
</div>
```

---

## 📖 Mais Informações

Acesse `/foundation/typography` no Design System para:
- 🎨 Ver todos os estilos com preview visual
- 📋 Copiar tokens e classes rapidamente
- 📊 Verificar contraste WCAG
- 🗺️ Ver mapeamento completo de aplicações
- 💡 Ler diretrizes detalhadas

---

## 💬 Dúvidas Frequentes

**Q: Posso usar tamanhos Tailwind (text-xl, text-2xl)?**  
A: Evite. Use classes semânticas (.text-h1, .text-body) para garantir consistência.

**Q: Qual a diferença entre --text-primary e --text-body?**  
A: São iguais (legacy). Use --text-body para novos projetos (mais semântico).

**Q: Posso usar cores customizadas?**  
A: Apenas se absolutamente necessário. Priorize tokens do sistema.

**Q: Como escolher entre .text-body e .text-label?**  
A: .text-body para parágrafos/conteúdo. .text-label para UI (botões, tabs, forms).

**Q: Preciso atualizar código antigo?**  
A: Não é obrigatório. Tokens legacy funcionam. Migre gradualmente.

---

**🚀 Pronto para usar! Sistema de tipografia completo e acessível.**

*Última atualização: 27/10/2025*
