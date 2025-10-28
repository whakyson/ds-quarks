# 📚 Exemplos Práticos - Sistema de Tipografia
## QUARKS +Energia Design System

---

## 🎯 Cenários Reais de Uso

### 1. Landing Page Hero Section

```tsx
// ✅ CORRETO
<section className="hero">
  <span className="text-overline text-[hsl(var(--text-caption))]">
    LANÇAMENTO 2025
  </span>
  
  <h1 className="text-display-lg mb-6">
    Energia Solar para Todos
  </h1>
  
  <p className="text-body-lg text-[hsl(var(--text-caption))] mb-8">
    Reduza sua conta de luz em até 95% com tecnologia sustentável 
    e de alta eficiência. Financiamento em até 120x.
  </p>
  
  <button className="text-label">
    Começar Agora
  </button>
</section>

// ❌ EVITE
<section className="hero">
  <span className="text-xs uppercase text-gray-500">LANÇAMENTO 2025</span>
  <h1 className="text-7xl font-bold">Energia Solar para Todos</h1>
  <p className="text-xl text-gray-600 mb-8">Reduza sua conta...</p>
  <button className="text-sm font-medium">Começar Agora</button>
</section>
```

---

### 2. Dashboard Card

```tsx
// ✅ CORRETO
<div className="card">
  <div className="flex items-center justify-between mb-4">
    <h3 className="text-h4">Geração Solar</h3>
    <span className="text-label-sm">HOJE</span>
  </div>
  
  <div className="text-display-sm mb-2">
    1,247 <span className="text-body-sm text-[hsl(var(--text-caption))]">kWh</span>
  </div>
  
  <p className="text-body-sm text-[hsl(var(--text-caption))] mb-4">
    +12% comparado a ontem
  </p>
  
  <div className="text-caption text-[hsl(var(--text-caption))]">
    Última atualização: há 5 minutos
  </div>
</div>

// ❌ EVITE
<div className="card">
  <h3 className="text-xl font-semibold">Geração Solar</h3>
  <div className="text-5xl font-bold">1,247 kWh</div>
  <p className="text-sm text-gray-600">+12% comparado a ontem</p>
  <div className="text-xs text-gray-400">Última atualização: há 5 minutos</div>
</div>
```

---

### 3. Formulário Completo

```tsx
// ✅ CORRETO
<form>
  <h2 className="text-h2 mb-6">Criar Conta</h2>
  
  <div className="form-field">
    <label className="text-label-lg block mb-2">
      Nome completo
    </label>
    <input 
      type="text"
      placeholder="Digite seu nome"
      className="input text-body placeholder:text-[hsl(var(--text-placeholder))]"
    />
    <p className="text-caption-lg text-[hsl(var(--text-caption))] mt-1">
      Como você prefere ser chamado
    </p>
  </div>
  
  <div className="form-field">
    <label className="text-label-lg block mb-2">
      Email
    </label>
    <input 
      type="email"
      placeholder="seu@email.com"
      className="input text-body placeholder:text-[hsl(var(--text-placeholder))]"
      aria-invalid="true"
    />
    <p className="text-caption-lg text-error mt-1">
      Por favor, insira um email válido
    </p>
  </div>
  
  <button type="submit" className="btn-primary text-label">
    Criar Conta
  </button>
</form>

// ❌ EVITE
<form>
  <h2 className="text-3xl font-bold mb-6">Criar Conta</h2>
  <label className="text-sm font-medium">Nome completo</label>
  <input type="text" placeholder="Digite seu nome" />
  <p className="text-xs text-gray-500">Como você prefere ser chamado</p>
  <span className="text-xs text-red-500">Email inválido</span>
</form>
```

---

### 4. Card de Produto E-commerce

```tsx
// ✅ CORRETO
<article className="product-card">
  <span className="text-label-sm">DESTAQUE</span>
  
  <h3 className="text-h3 mb-2">
    Painel Solar Monocristalino 550W
  </h3>
  
  <p className="text-body text-[hsl(var(--text-caption))] mb-4">
    Alta eficiência (21.5%) com garantia de performance de 25 anos. 
    Ideal para instalações residenciais e comerciais.
  </p>
  
  <div className="flex items-baseline gap-3 mb-4">
    <span className="text-display-sm">R$ 1.499</span>
    <span className="text-body-sm text-muted line-through">R$ 1.999</span>
    <span className="text-label-sm bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))] px-2 py-1 rounded">
      -25%
    </span>
  </div>
  
  <dl className="space-y-2 mb-6">
    <div className="flex justify-between">
      <dt className="text-label">Potência</dt>
      <dd className="text-body-sm">550W</dd>
    </div>
    <div className="flex justify-between">
      <dt className="text-label">Eficiência</dt>
      <dd className="text-body-sm">21.5%</dd>
    </div>
    <div className="flex justify-between">
      <dt className="text-label">Garantia</dt>
      <dd className="text-body-sm">25 anos</dd>
    </div>
  </dl>
  
  <button className="btn-primary text-label w-full">
    Adicionar ao Carrinho
  </button>
  
  <p className="text-caption text-[hsl(var(--text-caption))] mt-3 text-center">
    Frete grátis para todo o Brasil
  </p>
</article>

// ❌ EVITE
<div className="product-card">
  <span className="text-xs font-semibold uppercase">DESTAQUE</span>
  <h3 className="text-2xl font-semibold">Painel Solar 550W</h3>
  <p className="text-gray-600">Alta eficiência...</p>
  <div className="text-4xl font-bold">R$ 1.499</div>
  <span className="text-gray-500 line-through">R$ 1.999</span>
</div>
```

---

### 5. Tabela de Dados

```tsx
// ✅ CORRETO
<div>
  <h3 className="text-h3 mb-4">Histórico de Consumo</h3>
  
  <table>
    <thead>
      <tr>
        <th className="text-label text-left">Mês</th>
        <th className="text-label text-right">Consumo</th>
        <th className="text-label text-right">Geração</th>
        <th className="text-label text-center">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="text-body-sm">Janeiro 2025</td>
        <td className="text-body-sm text-right">450 kWh</td>
        <td className="text-body-sm text-right">520 kWh</td>
        <td className="text-center">
          <span className="text-label-sm bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))] px-2 py-1 rounded">
            POSITIVO
          </span>
        </td>
      </tr>
      <tr>
        <td className="text-body-sm">Dezembro 2024</td>
        <td className="text-body-sm text-right">480 kWh</td>
        <td className="text-body-sm text-right">390 kWh</td>
        <td className="text-center">
          <span className="text-label-sm bg-amber-50 text-amber-700 px-2 py-1 rounded">
            NEUTRO
          </span>
        </td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td className="text-label">Total</td>
        <td className="text-label text-right">930 kWh</td>
        <td className="text-label text-right">910 kWh</td>
        <td></td>
      </tr>
    </tfoot>
  </table>
  
  <p className="text-caption text-[hsl(var(--text-caption))] mt-4">
    Dados atualizados em 27/10/2025 às 14:30
  </p>
</div>

// ❌ EVITE
<table>
  <thead>
    <tr>
      <th className="text-sm font-semibold">Mês</th>
      <th className="text-sm font-semibold">Consumo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="text-sm">Janeiro</td>
      <td className="text-sm">450 kWh</td>
    </tr>
  </tbody>
</table>
```

---

### 6. Alert / Notificação

```tsx
// ✅ CORRETO
<div className="alert-success">
  <div className="flex gap-3">
    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
    <div>
      <h4 className="text-h6 mb-1">Pagamento confirmado</h4>
      <p className="text-body-sm text-[hsl(var(--text-caption))]">
        Sua fatura foi paga com sucesso. Você receberá um email de confirmação 
        em até 24 horas.
      </p>
      <button className="text-link mt-2">
        Ver comprovante
      </button>
    </div>
  </div>
</div>

// Erro
<div className="alert-error">
  <div className="flex gap-3">
    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
    <div>
      <h4 className="text-h6 text-error mb-1">Erro no processamento</h4>
      <p className="text-body-sm text-error">
        Não foi possível processar seu pagamento. Por favor, tente novamente 
        ou entre em contato com o suporte.
      </p>
    </div>
  </div>
</div>

// ❌ EVITE
<div className="alert">
  <h4 className="text-base font-semibold">Pagamento confirmado</h4>
  <p className="text-sm text-gray-600">Sua fatura foi paga...</p>
</div>
```

---

### 7. Navegação Principal

```tsx
// ✅ CORRETO
<nav>
  <div className="flex items-center gap-8">
    <a href="/" className="text-h5">QUARKS</a>
    
    <div className="flex gap-4">
      <a href="/produtos" className="text-label hover:text-[hsl(var(--text-link))]">
        Produtos
      </a>
      <a href="/solucoes" className="text-label hover:text-[hsl(var(--text-link))]">
        Soluções
      </a>
      <a href="/sobre" className="text-label hover:text-[hsl(var(--text-link))]">
        Sobre
      </a>
    </div>
    
    <button className="btn-primary text-label ml-auto">
      Começar Agora
    </button>
  </div>
</nav>

// Breadcrumb
<nav aria-label="Breadcrumb">
  <ol className="flex items-center gap-2">
    <li>
      <a href="/" className="text-caption-lg text-link">Home</a>
    </li>
    <li className="text-caption-lg text-muted">/</li>
    <li>
      <a href="/produtos" className="text-caption-lg text-link">Produtos</a>
    </li>
    <li className="text-caption-lg text-muted">/</li>
    <li className="text-caption-lg">Painéis Solares</li>
  </ol>
</nav>

// ❌ EVITE
<nav>
  <a href="/" className="text-sm">Home</a>
  <span className="text-gray-400">/</span>
  <a href="/produtos" className="text-sm text-blue-600">Produtos</a>
</nav>
```

---

### 8. Modal / Dialog

```tsx
// ✅ CORRETO
<dialog>
  <div className="modal-content">
    <h2 className="text-h3 mb-4">Confirmar exclusão</h2>
    
    <p className="text-body mb-6">
      Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.
    </p>
    
    <div className="flex gap-3 justify-end">
      <button className="btn-ghost text-label">
        Cancelar
      </button>
      <button className="btn-destructive text-label">
        Excluir
      </button>
    </div>
  </div>
</dialog>

// ❌ EVITE
<dialog>
  <h2 className="text-2xl font-bold">Confirmar exclusão</h2>
  <p className="text-gray-700">Tem certeza?</p>
  <button>Cancelar</button>
  <button>Excluir</button>
</dialog>
```

---

### 9. Página de Artigo / Blog

```tsx
// ✅ CORRETO
<article>
  <header className="mb-8">
    <div className="flex items-center gap-3 mb-4">
      <span className="text-overline">SUSTENTABILIDADE</span>
      <span className="text-caption text-muted">•</span>
      <time className="text-caption text-[hsl(var(--text-caption))]">
        27 de outubro de 2025
      </time>
    </div>
    
    <h1 className="text-display-sm mb-4">
      Como a Energia Solar Está Transformando o Brasil
    </h1>
    
    <p className="text-body-lg text-[hsl(var(--text-caption))]">
      Entenda os impactos econômicos, sociais e ambientais da expansão 
      da energia fotovoltaica no país.
    </p>
    
    <div className="flex items-center gap-4 mt-6">
      <img src="..." alt="..." className="w-10 h-10 rounded-full" />
      <div>
        <div className="text-label">João Silva</div>
        <div className="text-caption text-[hsl(var(--text-caption))]">
          Engenheiro de Energia
        </div>
      </div>
    </div>
  </header>
  
  <div className="prose">
    <h2 className="text-h2 mb-4">Introdução</h2>
    <p className="text-body mb-6">
      O Brasil está passando por uma transformação energética sem precedentes...
    </p>
    
    <h3 className="text-h3 mb-3">Crescimento Exponencial</h3>
    <p className="text-body mb-6">
      Nos últimos 5 anos, a capacidade instalada de energia solar cresceu mais de 500%...
    </p>
    
    <blockquote className="border-l-4 border-[hsl(var(--action-primary))] pl-6 my-8">
      <p className="text-body-lg italic text-[hsl(var(--text-caption))]">
        "A energia solar não é mais o futuro. É o presente que está 
        transformando milhões de vidas."
      </p>
      <cite className="text-caption text-[hsl(var(--text-caption))] mt-2 block">
        — Maria Santos, Especialista em Renováveis
      </cite>
    </blockquote>
  </div>
  
  <footer className="mt-12 pt-6 border-t border-[hsl(var(--border-default))]">
    <div className="flex items-center justify-between">
      <div className="text-caption text-[hsl(var(--text-caption))]">
        Compartilhar:
      </div>
      <div className="flex gap-4">
        <a href="#" className="text-link">Facebook</a>
        <a href="#" className="text-link">Twitter</a>
        <a href="#" className="text-link">LinkedIn</a>
      </div>
    </div>
  </footer>
</article>

// ❌ EVITE
<article>
  <h1 className="text-5xl font-bold">Título do Artigo</h1>
  <p className="text-xl text-gray-600">Subtítulo...</p>
  <div className="text-gray-700">Conteúdo...</div>
</article>
```

---

### 10. Tooltip

```tsx
// ✅ CORRETO
<Tooltip>
  <TooltipTrigger>
    <InfoIcon className="w-4 h-4" />
  </TooltipTrigger>
  <TooltipContent className="text-caption text-[hsl(var(--text-inverse))]">
    Clique para ver mais informações
  </TooltipContent>
</Tooltip>

// ❌ EVITE
<Tooltip>
  <span className="text-xs">Info</span>
</Tooltip>
```

---

## 📋 Checklist de Revisão

Antes de publicar, verifique:

- [ ] Todos os títulos usam `.text-h1` até `.text-h6` ou `.text-display-*`
- [ ] Corpo de texto usa `.text-body` ou variações
- [ ] Labels usam `.text-label` ou `.text-label-lg`
- [ ] Metadados usam `.text-caption` ou `.text-caption-lg`
- [ ] Links usam `.text-link` (com underline)
- [ ] Estados de erro usam `.text-error`
- [ ] Hierarquia é lógica (H1 → H2 → H3, sem pulos)
- [ ] Contraste está adequado (verifique em TypographyPage)
- [ ] Não há tamanhos arbitrários (text-xl, text-2xl)
- [ ] Não há cores hardcoded (text-gray-700)

---

## 🎯 Dica Final

**Quando em dúvida:**
1. Acesse `/foundation/typography` no Design System
2. Encontre o card mais similar ao seu caso
3. Clique em "Copiar"
4. Cole no código
5. Ajuste apenas o conteúdo

**Simples assim! 🚀**

---

*Última atualização: 27/10/2025*
