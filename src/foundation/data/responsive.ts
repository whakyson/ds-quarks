import { Monitor, Smartphone, Tablet } from 'lucide-react';

export type BreakpointId = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface ResponsiveBreakpoint {
  id: BreakpointId;
  name: string;
  token: string;
  minWidth: number;
  maxWidth?: number;
  description: string;
  guidance: string;
}

export interface ResponsiveGuideline {
  id: string;
  title: string;
  description: string;
  icon: typeof Smartphone | typeof Tablet | typeof Monitor;
}

export const responsiveBreakpoints: ResponsiveBreakpoint[] = [
  {
    id: 'base',
    name: 'Mobile (Base)',
    token: 'Default',
    minWidth: 0,
    maxWidth: 639,
    description: 'Smartphones em orientação retrato',
    guidance: 'Layout em uma coluna, navegação em bottom bar e ações essenciais visíveis.',
  },
  {
    id: 'sm',
    name: 'SM (Small)',
    token: 'sm:',
    minWidth: 640,
    maxWidth: 767,
    description: 'Smartphones em orientação paisagem',
    guidance: 'Permite duas colunas leves ou cards com medidas mais confortáveis.',
  },
  {
    id: 'md',
    name: 'MD (Medium)',
    token: 'md:',
    minWidth: 768,
    maxWidth: 1023,
    description: 'Tablets e dispositivos médios',
    guidance: 'Introduz navegação lateral opcional e grids em duas colunas.',
  },
  {
    id: 'lg',
    name: 'LG (Large)',
    token: 'lg:',
    minWidth: 1024,
    maxWidth: 1279,
    description: 'Desktops padrão',
    guidance: 'Layout com barra lateral fixa, grids de três colunas e tabelas completas.',
  },
  {
    id: 'xl',
    name: 'XL (Extra Large)',
    token: 'xl:',
    minWidth: 1280,
    maxWidth: 1535,
    description: 'Desktops largos',
    guidance: 'Maior margem lateral, cards amplos e uso de whitespace para respiro.',
  },
  {
    id: '2xl',
    name: '2XL (2X Large)',
    token: '2xl:',
    minWidth: 1536,
    description: 'Monitores ultra-wide',
    guidance: 'Ativa layouts em três ou quatro colunas, dashboards densos e painéis de apoio.',
  },
];

export const responsiveGuidelines: ResponsiveGuideline[] = [
  {
    id: 'mobile-first',
    title: 'Comece pela base mobile',
    description:
      'Defina estrutura, tipografia e hierarquia primeiro para a menor largura. Recursos extras aparecem progressivamente.',
    icon: Smartphone,
  },
  {
    id: 'tablet-enhancement',
    title: 'Adapte para tablets',
    description:
      'Introduza componentes com densidade média (grids em duas colunas, sections side-by-side, cards detalhados).',
    icon: Tablet,
  },
  {
    id: 'desktop-optimization',
    title: 'Otimize para desktop',
    description:
      'Aproveite barras laterais, tabelas completas e painéis auxiliares, mantendo foco e legibilidade.',
    icon: Monitor,
  },
];
