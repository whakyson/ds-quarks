/**
 * 🎛️ DESIGN SYSTEM CONFIG MANAGER
 * 
 * Interface visual para gerenciar configurações do Design System
 * Permite editar tokens e ver mudanças em tempo real
 * 
 * Baseado em: Material Theme Builder + Figma Design Tokens
 */

import { useState } from 'react';
import { Copy, Check, RefreshCw, Download, Upload, Settings, Eye, Code } from 'lucide-react';
import { brandConfig } from '../config/brand.config';
import { allComponentsConfig } from '../config/components.config';
import LogoPositiva from '../imports/LogoPositiva';
import LogoNeutra from '../imports/LogoNeutra';
import LogoNegativa from '../imports/Frame1';

type ConfigSection = 'brand' | 'components' | 'tokens' | 'preview';

export function DSConfigManager() {
  const [activeSection, setActiveSection] = useState<ConfigSection>('brand');
  const [copied, setCopied] = useState(false);
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportConfig = () => {
    const config = {
      brand: brandConfig,
      components: allComponentsConfig,
    };
    
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quarks-design-system-config.json';
    a.click();
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--background-primary))]">
      {/* Header */}
      <header className="border-b border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-[hsl(var(--text-emphasis))]">
                Design System Manager
              </h1>
              <p className="text-sm text-[hsl(var(--text-label))] mt-1">
                Gerencie configurações centralizadas do {brandConfig.designSystemName}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPreviewMode(prev => prev === 'light' ? 'dark' : 'light')}
                className="px-4 py-2 rounded-full border border-[hsl(var(--border-default))] 
                         hover:bg-[hsl(var(--background-secondary))] transition-all duration-200
                         flex items-center gap-2 text-sm"
              >
                <Eye className="w-4 h-4" />
                {previewMode === 'light' ? 'Light' : 'Dark'}
              </button>

              <button
                onClick={handleExportConfig}
                className="px-4 py-2 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] 
                         hover:bg-[#E56D00] transition-all duration-200
                         flex items-center gap-2 text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Exportar Config
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-6 border-b border-[hsl(var(--border-default))]">
            {(['brand', 'components', 'tokens', 'preview'] as ConfigSection[]).map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`
                  px-4 py-2 text-sm font-medium capitalize transition-all duration-200
                  border-b-2 -mb-px
                  ${activeSection === section
                    ? 'border-[hsl(var(--action-primary))] text-[hsl(var(--text-body))]'
                    : 'border-transparent text-[hsl(var(--text-label))] hover:text-[hsl(var(--text-body))]'
                  }
                `}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeSection === 'brand' && <BrandSection />}
        {activeSection === 'components' && <ComponentsSection />}
        {activeSection === 'tokens' && <TokensSection />}
        {activeSection === 'preview' && <PreviewSection mode={previewMode} />}
      </main>
    </div>
  );
}

// ==========================================
// BRAND SECTION
// ==========================================

function BrandSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[hsl(var(--text-emphasis))] mb-4">
          Identidade da Marca
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Informações Básicas</h3>
            <div className="space-y-3">
              <InfoRow label="Nome" value={brandConfig.name} />
              <InfoRow label="Tagline" value={brandConfig.tagline} />
              <InfoRow label="Design System" value={brandConfig.designSystemName} />
              <InfoRow label="Versão" value={brandConfig.version} />
            </div>
          </div>

          {/* Primary Color */}
          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Cor Primária</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-md"
                  style={{ backgroundColor: brandConfig.colors.primary.main }}
                />
                <div>
                  <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">
                    {brandConfig.colors.primary.main}
                  </p>
                  <p className="text-xs text-[hsl(var(--text-label))]">
                    Laranja QUARKS
                  </p>
                </div>
              </div>

              {/* Color Scale */}
              <div className="grid grid-cols-7 gap-2 mt-4">
                {Object.entries(brandConfig.colors.primary)
                  .filter(([key]) => !['default', 'hover', 'active', 'disabled', 'contrast'].includes(key))
                  .map(([key, value]) => (
                    <div key={key} className="space-y-1">
                      <div 
                        className="w-full h-12 rounded-md"
                        style={{ backgroundColor: value }}
                        title={`${key}: ${value}`}
                      />
                      <p className="text-xs text-center text-[hsl(var(--text-muted))]">
                        {key}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Logos */}
          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6 md:col-span-2">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Logos Disponíveis</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <LogoCard
                title="Positivo"
                description="Fundos claros, light mode"
                bg="#FFFFFF"
                LogoComponent={LogoPositiva}
              />
              <LogoCard
                title="Neutro"
                description="Contextos neutros"
                bg="#F5F5F5"
                LogoComponent={LogoNeutra}
              />
              <LogoCard
                title="Negativo"
                description="Fundos escuros, dark mode"
                bg="#1F2937"
                LogoComponent={LogoNegativa}
              />
            </div>
          </div>

          {/* Principles */}
          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6 md:col-span-2">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Princípios do Design</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {brandConfig.principles.core.map((principle, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="font-medium text-sm text-[hsl(var(--text-emphasis))]">
                    {principle.name}
                  </p>
                  <p className="text-xs text-[hsl(var(--text-label))] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENTS SECTION
// ==========================================

function ComponentsSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[hsl(var(--text-emphasis))] mb-4">
          Configuração de Componentes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Button Config */}
          <ConfigCard
            title="Button"
            config={{
              'Border Radius': allComponentsConfig.button.radius,
              'Height (md)': allComponentsConfig.button.height.md,
              'Font Weight': allComponentsConfig.button.fontWeight,
              'Transition': allComponentsConfig.button.transition.split(' ')[1], // duration
            }}
          />

          {/* Input Config */}
          <ConfigCard
            title="Input / Select / Textarea"
            config={{
              'Border Radius': allComponentsConfig.input.radius,
              'Height (md)': allComponentsConfig.input.height.md,
              'Border Width': allComponentsConfig.input.borderWidth,
              'Focus Ring': allComponentsConfig.input.focus.ringWidth,
            }}
          />

          {/* Card Config */}
          <ConfigCard
            title="Card"
            config={{
              'Border Radius': allComponentsConfig.card.radius,
              'Padding (md)': allComponentsConfig.card.padding.md,
              'Border Width': allComponentsConfig.card.borderWidth,
              'Transition': allComponentsConfig.card.transition.split(' ')[1],
            }}
          />

          {/* Badge Config */}
          <ConfigCard
            title="Badge"
            config={{
              'Border Radius': allComponentsConfig.badge.radius,
              'Font Weight': allComponentsConfig.badge.fontWeight,
              'Padding (md)': allComponentsConfig.badge.padding.md,
            }}
          />

          {/* Global Config */}
          <ConfigCard
            title="Global - Transitions"
            config={{
              'Duration Fast': allComponentsConfig.global.transitions.duration.fast,
              'Duration Default': allComponentsConfig.global.transitions.duration.default,
              'Duration Medium': allComponentsConfig.global.transitions.duration.medium,
              'Easing': 'Material easeInOut',
            }}
          />

          {/* Global Config - Focus */}
          <ConfigCard
            title="Global - Focus States"
            config={{
              'Ring Width': allComponentsConfig.global.focus.ringWidth.default,
              'Ring Color': 'var(--border-active)',
              'Ring Offset': allComponentsConfig.global.focus.ringOffset.sm,
              'Style': 'Sutil, não agressivo',
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TOKENS SECTION
// ==========================================

function TokensSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[hsl(var(--text-emphasis))] mb-4">
          Design Tokens
        </h2>
        
        <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 
                      rounded-md p-4 mb-6">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            <strong>Em desenvolvimento:</strong> Integração com /shared/DesignTokens.ts em andamento.
            Esta seção permitirá editar tokens primitivos, semânticos e de componentes em tempo real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Tokens Primitivos</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Cores base em hex, nunca usadas diretamente no código
            </p>
          </div>

          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Tokens Semânticos</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Mapeiam primitivos para conceitos (primary, secondary, etc)
            </p>
          </div>

          <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                        rounded-md p-6 md:col-span-2">
            <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">Tokens de Componentes</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Específicos de cada componente, herdam dos semânticos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// PREVIEW SECTION
// ==========================================

function PreviewSection({ mode }: { mode: 'light' | 'dark' }) {
  return (
    <div className={mode === 'dark' ? 'dark' : ''}>
      <div className="space-y-8 bg-[hsl(var(--background-primary))] p-6 rounded-md border border-[hsl(var(--border-default))]">
        <div>
          <h2 className="text-xl font-semibold text-[hsl(var(--text-emphasis))] mb-4">
            Preview - Modo {mode === 'light' ? 'Claro' : 'Escuro'}
          </h2>
          
          {/* Preview content */}
          <div className="space-y-6">
            {/* Buttons */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Buttons</p>
              <div className="flex flex-wrap gap-3">
                <button className="px-4 py-2 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] hover:bg-[#E56D00] transition-all duration-200">
                  Primary
                </button>
                <button className="px-4 py-2 rounded-full border border-[hsl(var(--border-default))] hover:bg-[hsl(var(--background-secondary))] transition-all duration-200">
                  Secondary
                </button>
                <button className="px-4 py-2 rounded-full hover:bg-[hsl(var(--background-secondary))] transition-all duration-200">
                  Ghost
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Cards</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] rounded-md p-4">
                  <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Default</p>
                </div>
                <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] rounded-md p-4 shadow-md">
                  <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Elevated</p>
                </div>
                <div className="bg-[hsl(var(--background-primary))] rounded-md p-4 shadow-sm">
                  <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Shadow Only</p>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Inputs</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Default input"
                  className="h-12 px-3 rounded-md border border-[hsl(var(--border-default))] 
                           bg-[hsl(var(--background-primary))] text-[hsl(var(--text-emphasis))]
                           focus:outline-none focus:border-[hsl(var(--border-active))] focus:ring-1 
                           focus:ring-[hsl(var(--border-active))] transition-all duration-200"
                />
                <input 
                  type="text" 
                  placeholder="Focused input"
                  className="h-12 px-3 rounded-md border border-[hsl(var(--border-active))] bg-[hsl(var(--background-primary))] text-[rgb(188,188,188)] ring-1 ring-[hsl(var(--border-active))]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// HELPER COMPONENTS
// ==========================================

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-[hsl(var(--text-label))]">{label}</span>
      <span className="text-sm font-medium text-[hsl(var(--text-emphasis))]">{value}</span>
    </div>
  );
}

function LogoCard({ title, description, bg, LogoComponent }: { 
  title: string; 
  description: string; 
  bg: string;
  LogoComponent: React.ComponentType;
}) {
  return (
    <div className="border border-[hsl(var(--border-default))] rounded-md overflow-hidden">
      <div className="h-32 flex items-center justify-center p-8" style={{ backgroundColor: bg }}>
        <div className="w-full max-w-[200px] h-20">
          <LogoComponent />
        </div>
      </div>
      <div className="p-3 bg-[hsl(var(--background-primary))]">
        <p className="text-sm font-medium text-[hsl(var(--text-emphasis))]">{title}</p>
        <p className="text-xs text-[hsl(var(--text-label))] mt-1">{description}</p>
      </div>
    </div>
  );
}

function ConfigCard({ title, config }: { title: string; config: Record<string, any> }) {
  return (
    <div className="bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] 
                  rounded-md p-6">
      <h3 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">{title}</h3>
      <div className="space-y-2">
        {Object.entries(config).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center text-sm">
            <span className="text-[hsl(var(--text-label))]">{key}</span>
            <code className="px-2 py-1 rounded bg-[hsl(var(--background-secondary))] 
                           text-[hsl(var(--text-emphasis))] font-mono text-xs">
              {String(value)}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}


