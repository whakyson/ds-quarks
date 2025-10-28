export interface SpacingToken {
  token: string;
  rem: string;
  px: string;
  description: string;
}

export const spacingScale: SpacingToken[] = [
  { token: '--space-0', rem: '0', px: '0px', description: 'Sem espaçamento' },
  { token: '--space-1', rem: '0.25rem', px: '4px', description: 'Espaço mínimo' },
  { token: '--space-2', rem: '0.5rem', px: '8px', description: 'Base do grid (8px)' },
  { token: '--space-3', rem: '0.75rem', px: '12px', description: 'Espaço pequeno' },
  { token: '--space-4', rem: '1rem', px: '16px', description: 'Espaço padrão' },
  { token: '--space-5', rem: '1.25rem', px: '20px', description: 'Espaço médio' },
  { token: '--space-6', rem: '1.5rem', px: '24px', description: 'Espaço confortável' },
  { token: '--space-7', rem: '1.75rem', px: '28px', description: 'Espaço generoso' },
  { token: '--space-8', rem: '2rem', px: '32px', description: 'Espaço grande' },
  { token: '--space-10', rem: '2.5rem', px: '40px', description: 'Espaço muito grande' },
  { token: '--space-12', rem: '3rem', px: '48px', description: 'Espaço extra grande' },
  { token: '--space-14', rem: '3.5rem', px: '56px', description: 'Espaço enorme' },
  { token: '--space-16', rem: '4rem', px: '64px', description: 'Espaço massivo' },
  { token: '--space-20', rem: '5rem', px: '80px', description: 'Espaço de seção' },
  { token: '--space-24', rem: '6rem', px: '96px', description: 'Espaço modular' },
  { token: '--space-32', rem: '8rem', px: '128px', description: 'Espaço de página' },
  { token: '--space-40', rem: '10rem', px: '160px', description: 'Hero ou destaques' },
  { token: '--space-48', rem: '12rem', px: '192px', description: 'Landing blocks' },
  { token: '--space-64', rem: '16rem', px: '256px', description: 'Máximo planejado' },
];
