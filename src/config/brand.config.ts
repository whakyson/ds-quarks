/**
 * 🎨 QUARKS +ENERGIA - BRAND CONFIGURATION
 * 
 * Configuração centralizada da identidade visual da marca QUARKS
 * Baseado em: Banco Inter + Orange DS + Material Design 3
 * 
 * @version 1.0.0
 * @author Design System Team
 */

// ==========================================
// MARCA E IDENTIDADE VISUAL
// ==========================================

export const brandConfig = {
  /**
   * Nome oficial da marca
   */
  name: 'QUARKS +Energia',
  
  /**
   * Slogan/Tagline
   */
  tagline: 'Engenharia Humana',
  
  /**
   * Nome do Design System
   */
  designSystemName: 'Engenharia Humana Design System',
  
  /**
   * Versão do Design System
   */
  version: '1.0.0',

  // ==========================================
  // CORES DA MARCA
  // ==========================================
  
  colors: {
    /**
     * Cor primária - Laranja QUARKS
     * Inspirado em: Banco Inter (var(--action-primary)) + Orange DS
     * Uso: CTAs, botões primários, links, destaques
     */
    primary: {
      main: 'var(--action-primary)',
      light: '#FF9533',
      lighter: '#FFB066',
      lightest: '#FFE4CC',
      dark: '#CC6200',
      darker: '#994A00',
      darkest: '#663100',
      
      // Tokens semânticos
      default: 'var(--action-primary)',
      hover: '#E56D00',
      active: '#CC6200',
      disabled: '#FFE4CC',
      
      // Contraste (para texto sobre laranja)
      contrast: '#FFFFFF',
    },

    /**
     * Cores neutras - Grayscale
     * Inspirado em: Material Design 3 + Banco Inter
     * Uso: textos, backgrounds, borders
     */
    neutral: {
      0: '#FFFFFF',
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
      950: '#0A0A0A',
      1000: '#000000',
    },

    /**
     * Cores semânticas - Status
     * Baseado em: Material Design 3 + Ant Design
     */
    success: {
      main: '#10B981',
      light: '#34D399',
      dark: '#059669',
      bg: '#D1FAE5',
      border: '#6EE7B7',
      contrast: '#FFFFFF',
    },

    error: {
      main: '#EF4444',
      light: '#F87171',
      dark: '#DC2626',
      bg: '#FEE2E2',
      border: '#FCA5A5',
      contrast: '#FFFFFF',
    },

    warning: {
      main: '#F59E0B',
      light: '#FBBF24',
      dark: '#D97706',
      bg: '#FEF3C7',
      border: '#FCD34D',
      contrast: '#000000',
    },

    info: {
      main: '#3B82F6',
      light: '#60A5FA',
      dark: '#2563EB',
      bg: '#DBEAFE',
      border: '#93C5FD',
      contrast: '#FFFFFF',
    },
  },

  // ==========================================
  // LOGOS
  // ==========================================
  
  logos: {
    /**
     * Logo principal (fundo claro)
     * Arquivo: /imports/LototipoQuarksPositivo.tsx
     */
    positive: {
      component: 'LototipoQuarksPositivo',
      path: '/imports/LototipoQuarksPositivo.tsx',
      usage: 'Fundos claros, light mode',
      backgroundColor: '#FFFFFF',
    },

    /**
     * Logo negativo (fundo escuro)
     * Arquivo: /imports/LototipoQuarksNegativo.tsx
     */
    negative: {
      component: 'LototipoQuarksNegativo',
      path: '/imports/LototipoQuarksNegativo.tsx',
      usage: 'Fundos escuros, dark mode',
      backgroundColor: '#000000',
    },

    /**
     * Logo neutro (grayscale)
     * Arquivo: /imports/LototipoQuarksNeutro.tsx
     */
    neutral: {
      component: 'LototipoQuarksNeutro',
      path: '/imports/LototipoQuarksNeutro.tsx',
      usage: 'Contextos neutros, monocromático',
      backgroundColor: 'transparent',
    },

    /**
     * Tamanhos padrão
     */
    sizes: {
      xs: { width: 80, height: 24 },   // Favicon, small UI
      sm: { width: 120, height: 36 },  // Navigation
      md: { width: 160, height: 48 },  // Header
      lg: { width: 240, height: 72 },  // Hero section
      xl: { width: 320, height: 96 },  // Landing page
    },

    /**
     * Área de proteção (clear space)
     * Baseado em: Orange DS guidelines
     */
    clearSpace: {
      minimum: '16px', // Espaço mínimo ao redor do logo
      recommended: '24px', // Espaço recomendado
    },

    /**
     * Tamanho mínimo permitido
     */
    minSize: {
      width: 80,
      height: 24,
      note: 'Abaixo disso, a legibilidade é comprometida',
    },
  },

  // ==========================================
  // TIPOGRAFIA DA MARCA
  // ==========================================
  
  typography: {
    /**
     * Fonte primária - Inter
     * Mesma do Banco Inter, GitHub, Vercel
     */
    fontFamily: {
      primary: 'Inter, system-ui, -apple-system, sans-serif',
      fallback: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },

    /**
     * Pesos disponíveis
     */
    fontWeights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },

    /**
     * Tom de voz (UX Writing)
     * Baseado em: Banco Inter + Polaris
     */
    voiceTone: {
      style: 'Direto, objetivo, acessível',
      characteristics: [
        'Claro e simples',
        'Técnico quando necessário',
        'Humano e empático',
        'Confiável e profissional',
      ],
      avoid: [
        'Jargões desnecessários',
        'Linguagem pomposa',
        'Termos ambíguos',
        'Promessas exageradas',
      ],
    },
  },

  // ==========================================
  // VALORES E PRINCÍPIOS
  // ==========================================
  
  principles: {
    /**
     * Princípios do Design System
     * Baseado em: Material Design + Carbon (IBM)
     */
    core: [
      {
        name: 'Simplicidade',
        description: 'Remover complexidade desnecessária. Cada elemento deve ter um propósito claro.',
      },
      {
        name: 'Consistência',
        description: 'Padrões previsíveis criam confiança. Mesmas ações, mesmos resultados.',
      },
      {
        name: 'Acessibilidade',
        description: 'Design inclusivo não é opcional. WCAG AA no mínimo, AAA quando possível.',
      },
      {
        name: 'Performance',
        description: 'Velocidade é uma feature. Componentes leves, carregamento rápido.',
      },
      {
        name: 'Escalabilidade',
        description: 'Pensar grande desde o início. Componentes devem funcionar em qualquer contexto.',
      },
    ],

    /**
     * Valores da marca QUARKS
     */
    values: [
      'Inovação com propósito',
      'Sustentabilidade',
      'Transparência',
      'Eficiência energética',
      'Relacionamento humano',
    ],
  },

  // ==========================================
  // APLICAÇÕES
  // ==========================================
  
  applications: {
    /**
     * Produtos/aplicações que usarão o DS
     */
    products: [
      {
        name: 'CRM QUARKS',
        description: 'Sistema de gestão de relacionamento com clientes',
        priority: 'high',
      },
      {
        name: 'Proposta Interativa',
        description: 'Ferramenta de criação e envio de propostas comerciais',
        priority: 'high',
      },
      {
        name: 'Site Institucional',
        description: 'Website corporativo da QUARKS +Energia',
        priority: 'medium',
      },
      {
        name: 'Landing Pages',
        description: 'Páginas de conversão para campanhas',
        priority: 'medium',
      },
      {
        name: 'Portal do Cliente',
        description: 'Área logada para clientes QUARKS',
        priority: 'high',
      },
      {
        name: 'Painel Administrativo',
        description: 'Gestão interna de operações',
        priority: 'medium',
      },
    ],
  },

  // ==========================================
  // REFERÊNCIAS DE DESIGN
  // ==========================================
  
  references: {
    /**
     * Design Systems de inspiração
     */
    designSystems: [
      {
        name: 'Banco Inter',
        url: 'https://inter.co',
        priority: 1,
        usedFor: 'Estrutura geral, cores, componentes financeiros',
      },
      {
        name: 'Material Design 3',
        url: 'https://m3.material.io',
        priority: 1,
        usedFor: 'Tokens, acessibilidade, motion design',
      },
      {
        name: 'Ant Design',
        url: 'https://ant.design',
        priority: 2,
        usedFor: 'Componentes enterprise, tabelas, formulários',
      },
      {
        name: 'Orange DS',
        url: 'https://system.design.orange.com',
        priority: 2,
        usedFor: 'Estratégia de cor laranja, acessibilidade',
      },
      {
        name: 'Polaris',
        url: 'https://polaris.shopify.com',
        priority: 3,
        usedFor: 'E-commerce patterns, UX guidelines',
      },
      {
        name: 'Carbon (IBM)',
        url: 'https://carbondesignsystem.com',
        priority: 3,
        usedFor: 'Acessibilidade AAA, data visualization',
      },
    ],
  },

  // ==========================================
  // METADADOS
  // ==========================================
  
  metadata: {
    createdAt: '2025-01-27',
    updatedAt: '2025-01-27',
    author: 'QUARKS Design System Team',
    license: 'Proprietary - QUARKS +Energia',
    repository: 'https://github.com/quarks-energia/design-system',
    documentation: 'https://design.quarks.com.br',
  },
} as const;

// ==========================================
// TYPE EXPORTS
// ==========================================

export type BrandConfig = typeof brandConfig;
export type BrandColors = typeof brandConfig.colors;
export type BrandLogos = typeof brandConfig.logos;

// ==========================================
// HELPER FUNCTIONS
// ==========================================

/**
 * Obtém a cor primária baseada no tema
 */
export const getPrimaryColor = (shade: keyof typeof brandConfig.colors.primary = 'main') => {
  return brandConfig.colors.primary[shade];
};

/**
 * Obtém a cor neutra baseada no shade
 */
export const getNeutralColor = (shade: keyof typeof brandConfig.colors.neutral) => {
  return brandConfig.colors.neutral[shade];
};

/**
 * Obtém o logo apropriado baseado no tema
 */
export const getLogoForTheme = (theme: 'light' | 'dark' | 'neutral' = 'light') => {
  const logoMap = {
    light: brandConfig.logos.positive,
    dark: brandConfig.logos.negative,
    neutral: brandConfig.logos.neutral,
  };
  
  return logoMap[theme];
};

/**
 * Valida contraste de cor (WCAG AA)
 */
export const validateContrast = (foreground: string, background: string): boolean => {
  // TODO: Implementar cálculo de contraste WCAG
  // Ratio mínimo: 4.5:1 para texto normal, 3:1 para texto grande
  return true;
};

export default brandConfig;
