/**
 * QUARKS Design System - Design Tokens
 * Configuração centralizada para gerenciar o design de forma consistente
 * 
 * Filosofia:
 * - Botões: rounded-full (totalmente arredondados)
 * - Outros componentes: rounded-md (4px)
 * - Focus: sem contorno laranja agressivo, usar ring sutil
 */

export const DesignTokens = {
  // ============================================
  // BORDER RADIUS
  // ============================================
  radius: {
    // Botões sempre totalmente arredondados
    button: 'rounded-full',
    
    // Componentes gerais - 4px
    card: 'rounded-md',
    input: 'rounded-md',
    select: 'rounded-md',
    textarea: 'rounded-md',
    dialog: 'rounded-md',
    alert: 'rounded-md',
    badge: 'rounded-md',
    dropdown: 'rounded-md',
    tooltip: 'rounded-md',
    
    // Componentes pequenos
    checkbox: 'rounded-md',
    radio: 'rounded-full',
    avatar: 'rounded-full',
    
    // Containers maiores
    section: 'rounded-md',
    modal: 'rounded-md',
  },

  // ============================================
  // FOCUS STATES
  // ============================================
  focus: {
    // Focus ring sutil - SEM laranja agressivo
    ring: 'focus:outline-none focus:ring-2 focus:ring-[hsl(var(--border-default))] focus:ring-offset-2',
    
    // Focus para botões primários
    buttonPrimary: 'focus:outline-none focus:ring-2 focus:ring-[hsl(var(--action-primary))]/30 focus:ring-offset-2',
    
    // Focus para inputs
    input: 'focus:outline-none focus:border-[hsl(var(--border-active))] focus:ring-1 focus:ring-[hsl(var(--border-active))]',
  },

  // ============================================
  // TRANSITIONS
  // ============================================
  transition: {
    default: 'transition-all duration-200 ease-in-out',
    fast: 'transition-all duration-150 ease-in-out',
    slow: 'transition-all duration-300 ease-in-out',
  },

  // ============================================
  // SHADOWS
  // ============================================
  shadow: {
    sm: 'shadow-sm',
    default: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  },

  // ============================================
  // SPACING
  // ============================================
  spacing: {
    buttonPadding: {
      sm: 'px-3 py-1.5',
      md: 'px-4 py-2',
      lg: 'px-6 py-3',
    },
    inputPadding: 'px-3 py-2',
    cardPadding: 'p-6',
  },

  // ============================================
  // COLORS (CSS Variables)
  // ============================================
  colors: {
    primary: 'var(--action-primary)',
    primaryHover: 'var(--action-primary-hover)',
    
    // Usar tokens CSS para resto
    background: {
      primary: 'hsl(var(--background-primary))',
      secondary: 'hsl(var(--background-secondary))',
      tertiary: 'hsl(var(--background-tertiary))',
    },
    text: {
      primary: 'hsl(var(--text-body))',
      secondary: 'hsl(var(--text-label))',
      tertiary: 'hsl(var(--text-muted))',
    },
    border: {
      default: 'hsl(var(--border-default))',
      active: 'hsl(var(--border-active))',
    },
  },
} as const;

/**
 * Helper function para combinar classes de tokens
 */
export const combineTokens = (...tokens: string[]) => {
  return tokens.filter(Boolean).join(' ');
};

/**
 * Preset de classes comuns
 */
export const ComponentPresets = {
  button: {
    base: combineTokens(
      DesignTokens.radius.button,
      DesignTokens.transition.default,
      DesignTokens.focus.buttonPrimary,
      'font-medium',
      'disabled:opacity-50 disabled:cursor-not-allowed'
    ),
    primary: 'bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] hover:bg-[hsl(var(--action-primary-hover))]',
    secondary: 'bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-body))] hover:bg-[hsl(var(--background-tertiary))]',
    outline: 'border border-[hsl(var(--border-default))] bg-transparent text-[hsl(var(--text-body))] hover:bg-[hsl(var(--background-secondary))]',
    ghost: 'bg-transparent text-[hsl(var(--text-body))] hover:bg-[hsl(var(--background-secondary))]',
  },
  
  card: {
    base: combineTokens(
      DesignTokens.radius.card,
      DesignTokens.transition.default,
      'bg-[hsl(var(--background-primary))]',
      'border border-[hsl(var(--border-default))]'
    ),
    hover: 'hover:shadow-lg hover:border-[hsl(var(--border-active))]',
  },
  
  input: {
    base: combineTokens(
      DesignTokens.radius.input,
      DesignTokens.transition.default,
      DesignTokens.focus.input,
      DesignTokens.spacing.inputPadding,
      'bg-[hsl(var(--background-primary))]',
      'border border-[hsl(var(--border-default))]',
      'text-[hsl(var(--text-body))]',
      'placeholder:text-[hsl(var(--text-muted))]'
    ),
  },
  
  badge: {
    base: combineTokens(
      DesignTokens.radius.badge,
      'px-2 py-1',
      'text-xs font-medium'
    ),
  },
};

export default DesignTokens;

