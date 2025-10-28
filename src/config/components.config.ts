/**
 * ⚙️ COMPONENTS CONFIGURATION
 * 
 * Configuração centralizada de TODOS os componentes do Design System
 * Mudanças aqui propagam automaticamente para todos os componentes
 * 
 * Baseado em:
 * - Banco Inter (estrutura)
 * - Material Design 3 (tokens)
 * - Ant Design (variants)
 * 
 * @version 1.0.0
 */

// ==========================================
// CONFIGURAÇÃO GLOBAL DE COMPONENTES
// ==========================================

export const componentsConfig = {
  /**
   * 🎨 BORDER RADIUS
   * Baseado em: Banco Inter + Orange DS
   */
  radius: {
    none: '0px',
    sm: '4px',      // Pequenos elementos (tags, pills)
    md: '6px',      // Checkbox, radio (círculos são full)
    lg: '8px',      // PADRÃO - Cards, Inputs, Selects, Modals
    xl: '12px',     // Containers grandes
    '2xl': '16px',  // Hero sections
    full: '9999px', // Botões, Pills, Avatares
  },

  /**
   * 🎯 FOCUS STATES
   * Baseado em: Material Design 3 (sutil, não agressivo)
   */
  focus: {
    // Ring width
    ringWidth: {
      default: '2px',
      subtle: '1px',
      bold: '3px',
    },

    // Ring colors (HSL para dark mode)
    ringColor: {
      default: 'hsl(var(--border-active))',     // Cinza neutro
      primary: 'hsl(var(--primary-default))',   // Laranja (apenas em casos especiais)
      error: 'hsl(var(--error-main))',
      success: 'hsl(var(--success-main))',
    },

    // Ring offset
    ringOffset: {
      none: '0px',
      sm: '1px',
      md: '2px',
      lg: '4px',
    },

    // Outline style
    outlineStyle: 'solid',
    outlineWidth: '0px', // Usar ring ao invés de outline
  },

  /**
   * 🎭 TRANSITIONS
   * Baseado em: Material Design 3 + Fluent 2
   */
  transitions: {
    // Durations
    duration: {
      instant: '0ms',
      fast: '150ms',      // Micro-interactions (hover, focus)
      default: '200ms',   // PADRÃO - maioria das transições
      medium: '300ms',    // Animações complexas
      slow: '500ms',      // Grandes mudanças de layout
    },

    // Easing curves
    easing: {
      default: 'cubic-bezier(0.4, 0.0, 0.2, 1)',  // Material easeInOut
      in: 'cubic-bezier(0.4, 0.0, 1, 1)',         // Material easeIn
      out: 'cubic-bezier(0.0, 0.0, 0.2, 1)',      // Material easeOut
      sharp: 'cubic-bezier(0.4, 0.0, 0.6, 1)',    // Material sharp
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', // Bounce effect
    },

    // Transition properties
    properties: {
      all: 'all',
      colors: 'color, background-color, border-color',
      transform: 'transform',
      opacity: 'opacity',
      shadow: 'box-shadow',
    },
  },

  /**
   * 📏 SIZING
   * Baseado em: Material Design 3 (8pt grid)
   */
  sizing: {
    // Component heights
    height: {
      xs: '24px',   // 3 units
      sm: '32px',   // 4 units
      md: '40px',   // 5 units
      lg: '48px',   // 6 units
      xl: '56px',   // 7 units
      '2xl': '64px', // 8 units
    },

    // Icon sizes
    icon: {
      xs: '12px',
      sm: '16px',
      md: '20px',
      lg: '24px',
      xl: '32px',
    },

    // Avatar sizes
    avatar: {
      xs: '24px',
      sm: '32px',
      md: '40px',
      lg: '48px',
      xl: '64px',
      '2xl': '80px',
    },
  },

  /**
   * 📦 SPACING
   * Baseado em: Material Design 3 (8pt grid)
   */
  spacing: {
    0: '0px',
    1: '4px',    // 0.5 unit
    2: '8px',    // 1 unit - BASE
    3: '12px',   // 1.5 units
    4: '16px',   // 2 units
    5: '20px',   // 2.5 units
    6: '24px',   // 3 units
    8: '32px',   // 4 units
    10: '40px',  // 5 units
    12: '48px',  // 6 units
    16: '64px',  // 8 units
    20: '80px',  // 10 units
    24: '96px',  // 12 units
  },

  /**
   * 🎨 ELEVATION (Shadows)
   * Baseado em: Material Design 3
   */
  elevation: {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },

} as const;

// ==========================================
// BUTTON CONFIGURATION
// ==========================================

export const buttonConfig = {
  /**
   * Configuração específica do componente Button
   * Baseado em: Banco Inter (rounded-full) + Material 3
   */
  
  // Border radius
  radius: componentsConfig.radius.full, // SEMPRE rounded-full para botões
  
  // Heights por tamanho
  height: {
    sm: componentsConfig.sizing.height.sm,   // 32px
    md: componentsConfig.sizing.height.md,   // 40px
    lg: componentsConfig.sizing.height.lg,   // 48px
  },

  // Padding horizontal
  paddingX: {
    sm: componentsConfig.spacing[3],  // 12px
    md: componentsConfig.spacing[4],  // 16px
    lg: componentsConfig.spacing[6],  // 24px
  },

  // Icon spacing
  iconSpacing: componentsConfig.spacing[2], // 8px

  // Font sizes
  fontSize: {
    sm: '14px',
    md: '16px',
    lg: '18px',
  },

  // Font weight
  fontWeight: 500, // medium

  // Transition
  transition: `${componentsConfig.transitions.properties.all} ${componentsConfig.transitions.duration.default} ${componentsConfig.transitions.easing.default}`,

  // Focus
  focus: {
    ringWidth: componentsConfig.focus.ringWidth.default,
    ringColor: componentsConfig.focus.ringColor.default,
    ringOffset: componentsConfig.focus.ringOffset.sm,
  },

  // Variants
  variants: {
    primary: {
      bg: 'var(--primary-default)',
      bgHover: 'var(--primary-hover)',
      bgActive: 'var(--primary-active)',
      color: 'var(--primary-contrast)',
      border: 'transparent',
    },
    secondary: {
      bg: 'transparent',
      bgHover: 'var(--background-secondary)',
      bgActive: 'var(--background-tertiary)',
      color: 'var(--text-primary)',
      border: 'var(--border-default)',
    },
    outline: {
      bg: 'transparent',
      bgHover: 'var(--background-secondary)',
      bgActive: 'var(--background-tertiary)',
      color: 'var(--text-primary)',
      border: 'var(--border-default)',
    },
    ghost: {
      bg: 'transparent',
      bgHover: 'var(--background-secondary)',
      bgActive: 'var(--background-tertiary)',
      color: 'var(--text-primary)',
      border: 'transparent',
    },
    danger: {
      bg: 'var(--error-main)',
      bgHover: 'var(--error-dark)',
      bgActive: 'var(--error-dark)',
      color: 'var(--error-contrast)',
      border: 'transparent',
    },
  },

} as const;

// ==========================================
// INPUT CONFIGURATION
// ==========================================

export const inputConfig = {
  /**
   * Configuração de Inputs, Selects, Textareas
   * Baseado em: Material Design 3 + Ant Design
   */
  
  // Border radius
  radius: componentsConfig.radius.lg, // 8px

  // Heights
  height: {
    sm: componentsConfig.sizing.height.sm,   // 32px
    md: componentsConfig.sizing.height.lg,   // 48px - Input padrão
    lg: componentsConfig.sizing.height.xl,   // 56px
  },

  // Padding
  paddingX: {
    sm: componentsConfig.spacing[2],  // 8px
    md: componentsConfig.spacing[3],  // 12px
    lg: componentsConfig.spacing[4],  // 16px
  },

  paddingY: {
    sm: componentsConfig.spacing[1],  // 4px
    md: componentsConfig.spacing[2],  // 8px
    lg: componentsConfig.spacing[3],  // 12px
  },

  // Font sizes
  fontSize: {
    sm: '14px',
    md: '16px',
    lg: '18px',
  },

  // Border width
  borderWidth: '1px',

  // Transition
  transition: `${componentsConfig.transitions.properties.colors} ${componentsConfig.transitions.duration.default} ${componentsConfig.transitions.easing.default}`,

  // Focus (sutil, não agressivo)
  focus: {
    ringWidth: componentsConfig.focus.ringWidth.subtle,
    ringColor: componentsConfig.focus.ringColor.default,
    ringOffset: componentsConfig.focus.ringOffset.none,
    borderColor: 'var(--border-active)',
  },

  // States
  states: {
    default: {
      bg: 'var(--background-primary)',
      border: 'var(--border-default)',
      color: 'var(--text-primary)',
      placeholder: 'var(--text-tertiary)',
    },
    hover: {
      border: 'var(--border-active)',
    },
    focus: {
      border: 'var(--border-active)',
      ring: 'var(--border-active)',
    },
    error: {
      border: 'var(--error-main)',
      ring: 'var(--error-main)',
    },
    disabled: {
      bg: 'var(--background-secondary)',
      opacity: '0.5',
      cursor: 'not-allowed',
    },
  },

  // Label
  label: {
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--text-primary)',
    marginBottom: componentsConfig.spacing[2], // 8px
  },

  // Helper text / Error
  helperText: {
    fontSize: '12px',
    marginTop: componentsConfig.spacing[1], // 4px
    color: 'var(--text-secondary)',
  },

  errorText: {
    fontSize: '12px',
    marginTop: componentsConfig.spacing[1], // 4px
    color: 'var(--error-main)',
  },

} as const;

// ==========================================
// CARD CONFIGURATION
// ==========================================

export const cardConfig = {
  /**
   * Configuração de Cards
   * Baseado em: Banco Inter + Material 3
   */
  
  // Border radius
  radius: componentsConfig.radius.lg, // 8px

  // Padding
  padding: {
    sm: componentsConfig.spacing[3],  // 12px
    md: componentsConfig.spacing[4],  // 16px
    lg: componentsConfig.spacing[6],  // 24px
    xl: componentsConfig.spacing[8],  // 32px
  },

  // Border width
  borderWidth: '1px',

  // Transition
  transition: `${componentsConfig.transitions.properties.all} ${componentsConfig.transitions.duration.default} ${componentsConfig.transitions.easing.default}`,

  // Variants
  variants: {
    default: {
      bg: 'var(--background-primary)',
      border: 'transparent',
      shadow: componentsConfig.elevation.sm,
    },
    outlined: {
      bg: 'var(--background-primary)',
      border: 'var(--border-default)',
      shadow: 'none',
    },
    elevated: {
      bg: 'var(--background-primary)',
      border: 'transparent',
      shadow: componentsConfig.elevation.md,
    },
  },

  // Hover (sutil)
  hover: {
    borderColor: 'var(--border-active)',
    shadow: componentsConfig.elevation.md,
  },

} as const;

// ==========================================
// BADGE CONFIGURATION
// ==========================================

export const badgeConfig = {
  /**
   * Configuração de Badges
   * Mudança: rounded-full → rounded-lg (8px)
   */
  
  // Border radius
  radius: componentsConfig.radius.lg, // 8px (não mais full)

  // Padding
  padding: {
    sm: `${componentsConfig.spacing[1]} ${componentsConfig.spacing[2]}`, // 4px 8px
    md: `${componentsConfig.spacing[1]} ${componentsConfig.spacing[3]}`, // 4px 12px
    lg: `${componentsConfig.spacing[2]} ${componentsConfig.spacing[4]}`, // 8px 16px
  },

  // Font sizes
  fontSize: {
    sm: '12px',
    md: '14px',
    lg: '16px',
  },

  // Font weight
  fontWeight: 500, // medium

  // Variants
  variants: {
    default: {
      bg: 'var(--background-secondary)',
      color: 'var(--text-primary)',
      border: 'var(--border-default)',
    },
    primary: {
      bg: 'var(--primary-default)',
      color: 'var(--primary-contrast)',
      border: 'transparent',
    },
    success: {
      bg: 'var(--success-bg)',
      color: 'var(--success-main)',
      border: 'var(--success-border)',
    },
    error: {
      bg: 'var(--error-bg)',
      color: 'var(--error-main)',
      border: 'var(--error-border)',
    },
    warning: {
      bg: 'var(--warning-bg)',
      color: 'var(--warning-main)',
      border: 'var(--warning-border)',
    },
    info: {
      bg: 'var(--info-bg)',
      color: 'var(--info-main)',
      border: 'var(--info-border)',
    },
  },

} as const;

// ==========================================
// CHECKBOX & RADIO CONFIGURATION
// ==========================================

export const checkboxConfig = {
  /**
   * Checkbox: rounded-md (6px)
   * Radio: rounded-full
   */
  
  checkbox: {
    radius: componentsConfig.radius.md, // 6px
    size: {
      sm: '16px',
      md: '20px',
      lg: '24px',
    },
  },

  radio: {
    radius: componentsConfig.radius.full, // sempre circular
    size: {
      sm: '16px',
      md: '20px',
      lg: '24px',
    },
    innerSize: {
      sm: '8px',
      md: '10px',
      lg: '12px',
    },
  },

  // Estados comuns
  borderWidth: '2px',
  
  colors: {
    default: 'var(--border-default)',
    checked: 'var(--primary-default)',
    hover: 'var(--border-active)',
    error: 'var(--error-main)',
  },

  focus: {
    ringWidth: componentsConfig.focus.ringWidth.default,
    ringColor: componentsConfig.focus.ringColor.default,
    ringOffset: componentsConfig.focus.ringOffset.sm,
  },

} as const;

// ==========================================
// DIALOG/MODAL CONFIGURATION
// ==========================================

export const dialogConfig = {
  /**
   * Configuração de Dialogs/Modals
   * Baseado em: Material Design 3
   */
  
  // Border radius
  radius: componentsConfig.radius.lg, // 8px (não mais 2xl)

  // Max widths
  maxWidth: {
    sm: '400px',
    md: '600px',
    lg: '800px',
    xl: '1000px',
  },

  // Padding
  padding: {
    header: componentsConfig.spacing[6],  // 24px
    content: componentsConfig.spacing[6], // 24px
    footer: componentsConfig.spacing[4],  // 16px
  },

  // Backdrop
  backdrop: {
    bg: 'rgba(0, 0, 0, 0.5)',
    blur: '4px',
  },

  // Shadow
  shadow: componentsConfig.elevation['2xl'],

  // Animation
  animation: {
    duration: componentsConfig.transitions.duration.medium,
    easing: componentsConfig.transitions.easing.default,
  },

} as const;

// ==========================================
// EXPORTS
// ==========================================

export const allComponentsConfig = {
  global: componentsConfig,
  button: buttonConfig,
  input: inputConfig,
  card: cardConfig,
  badge: badgeConfig,
  checkbox: checkboxConfig,
  dialog: dialogConfig,
} as const;

export type ComponentsConfig = typeof allComponentsConfig;
export type ButtonConfig = typeof buttonConfig;
export type InputConfig = typeof inputConfig;
export type CardConfig = typeof cardConfig;

export default allComponentsConfig;
