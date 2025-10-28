export interface TextColorToken {
  token: string;
  hsl: string;
  contrast: string;
  wcag: string;
  usage: string;
}

export interface TextColorGroup {
  id: string;
  title: string;
  description: string;
  tokens: TextColorToken[];
}

export interface TypographyStyle {
  className: string;
  title: string;
  size: string;
  weight: string;
  lineHeight: string;
  letterSpacing: string;
  color: string;
  usage: string;
  example: string;
}

export const textColorGroups: TextColorGroup[] = [
  {
    id: 'primary-text',
    title: 'Cores Principais (Hierarquia Progressiva)',
    description: 'Utilize estas cores para títulos, destaques e corpo principal.',
    tokens: [
      {
        token: '--text-heading',
        hsl: '222 8.3% 18.2%',
        contrast: '15.8:1',
        wcag: 'AAA',
        usage: 'H1, títulos principais críticos',
      },
      {
        token: '--text-emphasis',
        hsl: '218 11% 30%',
        contrast: '9.2:1',
        wcag: 'AAA',
        usage: 'H2-H3, conteúdo em destaque',
      },
      {
        token: '--text-body',
        hsl: '218 11% 30%',
        contrast: '9.2:1',
        wcag: 'AAA',
        usage: 'Corpo de texto padrão, parágrafos',
      },
    ],
  },
  {
    id: 'secondary-text',
    title: 'Cores Secundárias (Contexto e UI)',
    description: 'Suporte visual para subtítulos, labels e elementos de interface.',
    tokens: [
      {
        token: '--text-subheading',
        hsl: '220 13% 38%',
        contrast: '7.1:1',
        wcag: 'AAA',
        usage: 'H4-H6, subtítulos e categorias',
      },
      {
        token: '--text-label',
        hsl: '217 7% 45%',
        contrast: '4.6:1',
        wcag: 'AA+',
        usage: 'Labels de formulários, navegação, UI',
      },
      {
        token: '--text-caption',
        hsl: '217 7% 45%',
        contrast: '4.6:1',
        wcag: 'AA+',
        usage: 'Captions, timestamps, metadados',
      },
    ],
  },
  {
    id: 'tertiary-text',
    title: 'Cores Terciárias (Baixo contraste – use com cuidado)',
    description: 'Reserve para elementos desenfatizados ou placeholder.',
    tokens: [
      {
        token: '--text-muted',
        hsl: '220 13% 69%',
        contrast: '2.8:1',
        wcag: 'Texto grande',
        usage: 'Textos desenfatizados (>18px)',
      },
      {
        token: '--text-placeholder',
        hsl: '220 13% 69%',
        contrast: '2.8:1',
        wcag: 'Texto grande',
        usage: 'Placeholders de inputs',
      },
      {
        token: '--text-disabled',
        hsl: '215 15% 85%',
        contrast: '1.6:1',
        wcag: 'Não usar',
        usage: 'Apenas estados desabilitados',
      },
    ],
  },
  {
    id: 'special-text',
    title: 'Cores Especiais',
    description: 'Tokens específicos para ações, links e mensagens de feedback.',
    tokens: [
      {
        token: '--text-link',
        hsl: '28 100% 50%',
        contrast: '4.52:1',
        wcag: 'AA',
        usage: 'Links e ações textuais',
      },
      {
        token: '--text-error',
        hsl: '0 74% 42%',
        contrast: '4.7:1',
        wcag: 'AA+',
        usage: 'Mensagens de erro, validações',
      },
      {
        token: '--text-on-primary',
        hsl: '0 0% 100%',
        contrast: '4.52:1',
        wcag: 'AA',
        usage: 'Texto sobre fundos laranja/escuros',
      },
    ],
  },
];

export const displayStyles: TypographyStyle[] = [
  {
    className: 'text-display-lg',
    title: 'Display Large',
    size: '72px',
    weight: '700',
    lineHeight: '1.1',
    letterSpacing: '-0.02em',
    color: '--text-heading',
    usage: 'Hero sections, títulos principais de landing pages',
    example: 'Energia Renovável',
  },
  {
    className: 'text-display-md',
    title: 'Display Medium',
    size: '60px',
    weight: '700',
    lineHeight: '1.1',
    letterSpacing: '-0.01em',
    color: '--text-heading',
    usage: 'Section headers, títulos de seções grandes',
    example: 'Soluções Sustentáveis',
  },
  {
    className: 'text-display-sm',
    title: 'Display Small',
    size: '48px',
    weight: '600',
    lineHeight: '1.2',
    letterSpacing: '-0.01em',
    color: '--text-heading',
    usage: 'Feature titles, títulos de recursos',
    example: 'Inovação Sustentável',
  },
];

export const headingStyles: TypographyStyle[] = [
  {
    className: 'text-h1',
    title: 'Heading 1',
    size: '36px',
    weight: '700',
    lineHeight: '1.2',
    letterSpacing: '-0.01em',
    color: '--text-heading',
    usage: 'Título principal da página',
    example: 'Dashboard de Energia',
  },
  {
    className: 'text-h2',
    title: 'Heading 2',
    size: '30px',
    weight: '600',
    lineHeight: '1.3',
    letterSpacing: '0',
    color: '--text-emphasis',
    usage: 'Títulos de seções principais',
    example: 'Consumo Mensal',
  },
  {
    className: 'text-h3',
    title: 'Heading 3',
    size: '24px',
    weight: '600',
    lineHeight: '1.3',
    letterSpacing: '0',
    color: '--text-emphasis',
    usage: 'Títulos de subseções',
    example: 'Estatísticas do Período',
  },
  {
    className: 'text-h4',
    title: 'Heading 4',
    size: '20px',
    weight: '600',
    lineHeight: '1.4',
    letterSpacing: '0',
    color: '--text-subheading',
    usage: 'Títulos de cards e widgets',
    example: 'Geração Solar',
  },
  {
    className: 'text-h5',
    title: 'Heading 5',
    size: '18px',
    weight: '600',
    lineHeight: '1.4',
    letterSpacing: '0',
    color: '--text-subheading',
    usage: 'Labels destacados e títulos menores',
    example: 'Detalhes do Sistema',
  },
  {
    className: 'text-h6',
    title: 'Heading 6',
    size: '16px',
    weight: '600',
    lineHeight: '1.5',
    letterSpacing: '0',
    color: '--text-subheading',
    usage: 'Headings em listas, categorias',
    example: 'Informações Técnicas',
  },
];

export const bodyStyles: TypographyStyle[] = [
  {
    className: 'text-body-lg',
    title: 'Body Large',
    size: '18px',
    weight: '400',
    lineHeight: '1.6',
    letterSpacing: '0',
    color: '--text-body',
    usage: 'Parágrafos introdutórios, destaque de conteúdo',
    example:
      'A energia solar é uma fonte limpa e renovável que reduz custos e impacto ambiental.',
  },
  {
    className: 'text-body',
    title: 'Body Medium',
    size: '16px',
    weight: '400',
    lineHeight: '1.6',
    letterSpacing: '0',
    color: '--text-body',
    usage: 'Corpo de texto padrão, parágrafos, listas',
    example:
      'Nosso sistema monitora em tempo real o consumo e geração de energia, fornecendo dados precisos.',
  },
  {
    className: 'text-body-sm',
    title: 'Body Small',
    size: '14px',
    weight: '400',
    lineHeight: '1.5',
    letterSpacing: '0',
    color: '--text-body',
    usage: 'Conteúdo secundário, descrições',
    example:
      'Ideal para instalações residenciais e comerciais com monitoramento 24/7.',
  },
];

export const labelStyles: TypographyStyle[] = [
  {
    className: 'text-label-lg',
    title: 'Label Large',
    size: '14px',
    weight: '500',
    lineHeight: '1.4',
    letterSpacing: '0',
    color: '--text-label',
    usage: 'Labels de formulários, campos',
    example: 'Email do usuário',
  },
  {
    className: 'text-label',
    title: 'Label Medium',
    size: '14px',
    weight: '500',
    lineHeight: '1.4',
    letterSpacing: '0.01em',
    color: '--text-label',
    usage: 'Botões, tabs, navegação',
    example: 'Salvar alterações',
  },
  {
    className: 'text-label-sm',
    title: 'Label Small',
    size: '12px',
    weight: '500',
    lineHeight: '1.3',
    letterSpacing: '0.05em',
    color: '--text-label',
    usage: 'Badges, tags e categorias',
    example: 'NOVO',
  },
];

export const captionStyles: TypographyStyle[] = [
  {
    className: 'text-caption-lg',
    title: 'Caption Large',
    size: '14px',
    weight: '400',
    lineHeight: '1.4',
    letterSpacing: '0',
    color: '--text-caption',
    usage: 'Helper text, legendas de imagens',
    example: 'Última atualização: há 5 minutos',
  },
  {
    className: 'text-caption',
    title: 'Caption',
    size: '12px',
    weight: '400',
    lineHeight: '1.4',
    letterSpacing: '0',
    color: '--text-caption',
    usage: 'Timestamps e metadados pequenos',
    example: '27/10/2025 às 14:30',
  },
  {
    className: 'text-overline',
    title: 'Overline',
    size: '12px',
    weight: '600',
    lineHeight: '1.3',
    letterSpacing: '0.08em',
    color: '--text-caption',
    usage: 'Categorias, labels de seções',
    example: 'CATEGORIAS',
  },
];
