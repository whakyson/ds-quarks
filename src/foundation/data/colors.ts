export interface ColorSwatch {
  id: string;
  token: string;
  name: string;
  hsl: string;
  hex?: string;
  description: string;
  highlight?: boolean;
  isDark?: boolean;
}

export interface ColorGroup {
  id: string;
  title: string;
  description: string;
  swatches: ColorSwatch[];
}

export const primaryPalette: ColorGroup = {
  id: 'primary',
  title: 'QUARKS Orange',
  description:
    'Cor de marca usada para ações principais, CTA e elementos de destaque.',
  swatches: [
    {
      id: 'orange-50',
      token: '--quarks-orange-50',
      name: 'Orange 50',
      hsl: '28 100% 97%',
      hex: '#FFF7ED',
      description: 'Fundos muito claros, highlights sutis, chips.',
    },
    {
      id: 'orange-100',
      token: '--quarks-orange-100',
      name: 'Orange 100',
      hsl: '28 100% 94%',
      hex: '#FFEAD9',
      description: 'Fundos de avisos brand-safe, banners informativos.',
    },
    {
      id: 'orange-200',
      token: '--quarks-orange-200',
      name: 'Orange 200',
      hsl: '28 100% 88%',
      hex: '#FFD3B2',
      description: 'Bordas suaves e gráficos ambientados.',
    },
    {
      id: 'orange-300',
      token: '--quarks-orange-300',
      name: 'Orange 300',
      hsl: '28 100% 78%',
      hex: '#FFB680',
      description: 'Ícones brand, gráficos e elementos decorativos.',
    },
    {
      id: 'orange-400',
      token: '--quarks-orange-400',
      name: 'Orange 400',
      hsl: '28 100% 65%',
      hex: '#FF9640',
      description: 'Hover de elementos brand e estados ativos leves.',
    },
    {
      id: 'orange-500',
      token: '--quarks-orange-500',
      name: 'Orange 500',
      hsl: '28 100% 50%',
      hex: 'var(--action-primary)',
      description: 'Cor principal – botões primários, links brand.',
      highlight: true,
    },
    {
      id: 'orange-600',
      token: '--quarks-orange-600',
      name: 'Orange 600',
      hsl: '28 100% 45%',
      hex: '#E66D00',
      description: 'Hover/pressed de botões primários.',
      isDark: true,
    },
    {
      id: 'orange-700',
      token: '--quarks-orange-700',
      name: 'Orange 700',
      hsl: '28 90% 40%',
      hex: '#CC6000',
      description: 'Estado ativo forte e indicadores de status.',
      isDark: true,
    },
    {
      id: 'orange-800',
      token: '--quarks-orange-800',
      name: 'Orange 800',
      hsl: '28 85% 35%',
      description: 'Variações escuras especiais, gradientes.',
      isDark: true,
    },
    {
      id: 'orange-900',
      token: '--quarks-orange-900',
      name: 'Orange 900',
      hsl: '28 80% 25%',
      description: 'Usar apenas em contrastes extremos ou dark mode.',
      isDark: true,
    },
  ],
};

export const neutralPalette: ColorGroup = {
  id: 'neutrals',
  title: 'Escala Neutra',
  description:
    'Cinzas responsáveis por 90% da interface. Use laranja apenas para chamar atenção.',
  swatches: [
    {
      id: 'neutral-50',
      token: '--quarks-neutral-50',
      name: 'Neutral 50',
      hsl: '0 0% 98%',
      hex: '#FAFAFA',
      description: 'Fundos neutros muito claros.',
    },
    {
      id: 'neutral-100',
      token: '--quarks-neutral-100',
      name: 'Neutral 100',
      hsl: '220 13% 96%',
      hex: '#F4F5F6',
      description: 'Fundos secundários, inputs, cartões.',
    },
    {
      id: 'neutral-200',
      token: '--quarks-neutral-200',
      name: 'Neutral 200',
      hsl: '220 13% 92%',
      hex: '#E8E9EB',
      description: 'Hover de elementos neutros, superfícies elevadas.',
    },
    {
      id: 'neutral-300',
      token: '--quarks-neutral-300',
      name: 'Neutral 300',
      hsl: '215 15% 85%',
      hex: '#D4D8DD',
      description: 'Bordas padrão, divisores, placeholders ativos.',
    },
    {
      id: 'neutral-400',
      token: '--quarks-neutral-400',
      name: 'Neutral 400',
      hsl: '220 13% 69%',
      hex: '#ADB3BC',
      description: 'Ícones muted, texto desativado.',
    },
    {
      id: 'neutral-500',
      token: '--quarks-neutral-500',
      name: 'Neutral 500',
      hsl: '217 7% 45%',
      hex: '#6C737E',
      description: 'Labels, navegação, texto secundário.',
      isDark: true,
    },
    {
      id: 'neutral-600',
      token: '--quarks-neutral-600',
      name: 'Neutral 600',
      hsl: '220 13% 38%',
      hex: '#525861',
      description: 'Texto em hover, ícones ativos.',
      isDark: true,
    },
    {
      id: 'neutral-700',
      token: '--quarks-neutral-700',
      name: 'Neutral 700',
      hsl: '218 11% 30%',
      hex: '#3F444C',
      description: 'Texto forte, headings secundários.',
      isDark: true,
    },
    {
      id: 'neutral-800',
      token: '--quarks-neutral-800',
      name: 'Neutral 800',
      hsl: '222 8.3% 18.2%',
      hex: '#1E232A',
      description: 'Texto principal, títulos críticos.',
      highlight: true,
      isDark: true,
    },
    {
      id: 'neutral-900',
      token: '--quarks-neutral-900',
      name: 'Neutral 900',
      hsl: '220 13% 12%',
      hex: '#1A1D23',
      description: 'Fundo inverso (dark surfaces), headers densos.',
      isDark: true,
    },
  ],
};

export const feedbackPalette: ColorGroup = {
  id: 'feedback',
  title: 'Feedback Mínimo',
  description: 'Vermelho exclusivo para estados de erro e validações críticas.',
  swatches: [
    {
      id: 'error-50',
      token: '--quarks-error-50',
      name: 'Error 50',
      hsl: '0 86% 97%',
      hex: '#FFE5E5',
      description: 'Fundos de alertas, mensagens leves.',
    },
    {
      id: 'error-500',
      token: '--quarks-error-500',
      name: 'Error 500',
      hsl: '0 84% 60%',
      hex: '#EF4444',
      description: 'Ícones e mensagens de erro.',
    },
    {
      id: 'error-700',
      token: '--quarks-error-700',
      name: 'Error 700',
      hsl: '0 74% 42%',
      hex: '#B91C1C',
      description: 'Texto de erro, ênfase alto contraste.',
      isDark: true,
    },
  ],
};

export const colorGroups: ColorGroup[] = [
  primaryPalette,
  neutralPalette,
  feedbackPalette,
];
