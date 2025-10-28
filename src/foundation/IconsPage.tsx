import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import {
  Home, Settings, User, Bell, Search, Mail, Heart, Star, 
  ChevronRight, ChevronDown, Check, X, Plus, Minus,
  Edit, Trash, Download, Upload, Share, Copy,
  Calendar, Clock, MapPin, Phone, MessageSquare,
  Camera, Image, File, Folder, Lock, Eye,
  AlertCircle, Info, HelpCircle, CheckCircle, XCircle, CheckCircle2,
  ShoppingCart, CreditCard, Package, TrendingUp
} from 'lucide-react';

export function IconsPage() {
  const iconSizes = [
    { size: 12, class: 'w-3 h-3', name: 'XS', use: 'Inline com texto pequeno' },
    { size: 16, class: 'w-4 h-4', name: 'SM', use: 'Inline com texto base' },
    { size: 20, class: 'w-5 h-5', name: 'MD', use: 'Botões e inputs' },
    { size: 24, class: 'w-6 h-6', name: 'LG', use: 'Navegação e headers' },
    { size: 32, class: 'w-8 h-8', name: 'XL', use: 'Features e destaque' },
    { size: 48, class: 'w-12 h-12', name: '2XL', use: 'Hero sections' },
  ];

  const commonIcons = [
    { icon: Home, name: 'Home', component: 'Home' },
    { icon: Settings, name: 'Settings', component: 'Settings' },
    { icon: User, name: 'User', component: 'User' },
    { icon: Bell, name: 'Bell', component: 'Bell' },
    { icon: Search, name: 'Search', component: 'Search' },
    { icon: Mail, name: 'Mail', component: 'Mail' },
    { icon: Heart, name: 'Heart', component: 'Heart' },
    { icon: Star, name: 'Star', component: 'Star' },
    { icon: ChevronRight, name: 'ChevronRight', component: 'ChevronRight' },
    { icon: ChevronDown, name: 'ChevronDown', component: 'ChevronDown' },
    { icon: Check, name: 'Check', component: 'Check' },
    { icon: X, name: 'X', component: 'X' },
    { icon: Plus, name: 'Plus', component: 'Plus' },
    { icon: Minus, name: 'Minus', component: 'Minus' },
    { icon: Edit, name: 'Edit', component: 'Edit' },
    { icon: Trash, name: 'Trash', component: 'Trash' },
    { icon: Download, name: 'Download', component: 'Download' },
    { icon: Upload, name: 'Upload', component: 'Upload' },
    { icon: Share, name: 'Share', component: 'Share' },
    { icon: Copy, name: 'Copy', component: 'Copy' },
    { icon: Calendar, name: 'Calendar', component: 'Calendar' },
    { icon: Clock, name: 'Clock', component: 'Clock' },
    { icon: MapPin, name: 'MapPin', component: 'MapPin' },
    { icon: Phone, name: 'Phone', component: 'Phone' },
    { icon: MessageSquare, name: 'MessageSquare', component: 'MessageSquare' },
    { icon: Camera, name: 'Camera', component: 'Camera' },
    { icon: Image, name: 'Image', component: 'Image' },
    { icon: File, name: 'File', component: 'File' },
    { icon: Folder, name: 'Folder', component: 'Folder' },
    { icon: Lock, name: 'Lock', component: 'Lock' },
    { icon: Eye, name: 'Eye', component: 'Eye' },
    { icon: AlertCircle, name: 'AlertCircle', component: 'AlertCircle' },
    { icon: Info, name: 'Info', component: 'Info' },
    { icon: HelpCircle, name: 'HelpCircle', component: 'HelpCircle' },
    { icon: CheckCircle, name: 'CheckCircle', component: 'CheckCircle' },
    { icon: XCircle, name: 'XCircle', component: 'XCircle' },
    { icon: ShoppingCart, name: 'ShoppingCart', component: 'ShoppingCart' },
    { icon: CreditCard, name: 'CreditCard', component: 'CreditCard' },
    { icon: Package, name: 'Package', component: 'Package' },
    { icon: TrendingUp, name: 'TrendingUp', component: 'TrendingUp' },
  ];

  return (
    <DocumentationBlock
      title="Ícones"
      technicalName="Icons"
      category="Foundation"
      description="Sistema de ícones baseado na biblioteca Lucide React, que oferece mais de 1000 ícones consistentes, modernos e otimizados. Todos os ícones são SVG e podem ser customizados via props."
    >
      {/* Biblioteca */}
      <Section
        title="Biblioteca Lucide React"
        description="Usamos a Lucide React como biblioteca oficial de ícones do Design System."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Por que Lucide?</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Consistente:</strong> Todos os ícones seguem o mesmo grid e estilo</li>
                <li>• <strong>Moderna:</strong> Design limpo e minimalista, alinhado com Material 3</li>
                <li>• <strong>Completa:</strong> Mais de 1000 ícones para todos os casos de uso</li>
                <li>• <strong>Otimizada:</strong> SVG leves e tree-shakable, importa apenas o necessário</li>
                <li>• <strong>Customizável:</strong> Tamanho, cor e stroke via props React</li>
                <li>• <strong>Acessível:</strong> Suporte a aria-label e role automáticos</li>
              </ul>
            </div>

            <div className="pt-4">
              <CodeSnippet
                language="bash"
                code={`# Instalação
npm install lucide-react`}
              />
            </div>

            <div>
              <CodeSnippet
                language="tsx"
                code={`// Importação e uso
import { Home, Settings, User } from 'lucide-react';

function MyComponent() {
  return (
    <div>
      <Home className="w-6 h-6" />
      <Settings className="w-5 h-5 text-gray-500" />
      <User className="w-4 h-4" strokeWidth={1.5} />
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos de Ícones"
        description="Sistema de tamanhos padronizados para ícones, de 12px a 48px."
      >
        <div className="space-y-4">
          {iconSizes.map((size) => (
            <div key={size.size} className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Info */}
                <div className="space-y-3">
                  <div>
                    <div className="text-lg font-medium text-[hsl(var(--text-emphasis))]">
                      Size {size.name} ({size.size}px)
                    </div>
                    <div className="text-sm text-[hsl(var(--text-label))] mt-1">
                      {size.use}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Classe Tailwind</div>
                    <code className="text-xs font-mono bg-[hsl(var(--background-primary))] px-3 py-2 rounded-md block">
                      className="{size.class}"
                    </code>
                  </div>

                  <div>
                    <CodeSnippet
                      language="tsx"
                      code={`<Home className="${size.class}" />`}
                    />
                  </div>
                </div>

                {/* Preview */}
                <div className="flex items-center justify-center gap-6">
                  <Home className={size.class} />
                  <Settings className={size.class} />
                  <User className={size.class} />
                  <Bell className={size.class} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Galeria de Ícones */}
      <Section
        title="Ícones Comuns"
        description="Galeria dos ícones mais utilizados no Design System. Veja a biblioteca completa em lucide.dev."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {commonIcons.map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center gap-2 p-3 rounded-md hover:bg-[hsl(var(--background-primary))] cursor-pointer transition-colors group"
                title={item.name}
              >
                <div className="w-12 h-12 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-[hsl(var(--text-emphasis))] group-hover:text-[hsl(var(--action-primary))] transition-colors" />
                </div>
                <div className="text-xs text-[hsl(var(--text-muted))] text-center line-clamp-2">
                  {item.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-[hsl(var(--action-primary)/0.1)] rounded-md p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[hsl(var(--action-primary))] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[hsl(var(--text-emphasis))] mb-1">
                Biblioteca Completa
              </div>
              <div className="text-sm text-[hsl(var(--text-label))]">
                Veja todos os ícones disponíveis em{' '}
                <a
                  href="https://lucide.dev/icons"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[hsl(var(--action-primary))] hover:underline font-medium"
                >
                  lucide.dev/icons
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Cores e Estados */}
      <Section
        title="Cores e Estados"
        description="Aplicação de cores semânticas e estados visuais em ícones."
      >
        <VariantGrid columns={4}>
          <VariantItem label="Primary" description="Cor principal">
            <Home className="w-8 h-8 text-[hsl(var(--text-emphasis))]" />
          </VariantItem>

          <VariantItem label="Secondary" description="Cor secundária">
            <Settings className="w-8 h-8 text-[hsl(var(--text-label))]" />
          </VariantItem>

          <VariantItem label="Tertiary" description="Cor terciária">
            <User className="w-8 h-8 text-[hsl(var(--text-muted))]" />
          </VariantItem>

          <VariantItem label="Disabled" description="Estado desabilitado">
            <Bell className="w-8 h-8 text-[hsl(var(--text-disabled))]" />
          </VariantItem>

          <VariantItem label="Action" description="Cor de ação">
            <Heart className="w-8 h-8 text-[hsl(var(--action-primary))]" />
          </VariantItem>

          <VariantItem label="Success" description="Sucesso">
            <CheckCircle className="w-8 h-8 text-[hsl(var(--action-primary))]" />
          </VariantItem>

          <VariantItem label="Error" description="Erro">
            <XCircle className="w-8 h-8 text-[hsl(var(--state-error))]" />
          </VariantItem>

          <VariantItem label="Warning" description="Aviso">
            <AlertCircle className="w-8 h-8 text-yellow-600" />
          </VariantItem>
        </VariantGrid>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Cores semânticas
<Home className="w-6 h-6 text-[hsl(var(--text-emphasis))]" />
<Settings className="w-6 h-6 text-[hsl(var(--text-label))]" />
<Heart className="w-6 h-6 text-[hsl(var(--action-primary))]" />
<CheckCircle className="w-6 h-6 text-[hsl(var(--action-primary))]" />
<XCircle className="w-6 h-6 text-[hsl(var(--state-error))]" />`}
          />
        </div>
      </Section>

      {/* Stroke Width */}
      <Section
        title="Espessura do Traço"
        description="Ajuste da espessura do stroke para criar hierarquia visual."
      >
        <VariantGrid columns={4}>
          <VariantItem label="Thin (1)" description="Traço fino">
            <Home className="w-8 h-8" strokeWidth={1} />
          </VariantItem>

          <VariantItem label="Default (1.5)" description="Traço padrão">
            <Home className="w-8 h-8" strokeWidth={1.5} />
          </VariantItem>

          <VariantItem label="Medium (2)" description="Traço médio">
            <Home className="w-8 h-8" strokeWidth={2} />
          </VariantItem>

          <VariantItem label="Bold (2.5)" description="Traço grosso">
            <Home className="w-8 h-8" strokeWidth={2.5} />
          </VariantItem>
        </VariantGrid>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Ajustando stroke width
<Home className="w-6 h-6" strokeWidth={1} />    // Fino
<Home className="w-6 h-6" strokeWidth={1.5} />  // Padrão
<Home className="w-6 h-6" strokeWidth={2} />    // Médio
<Home className="w-6 h-6" strokeWidth={2.5} />  // Grosso`}
          />
        </div>
      </Section>

      {/* Aplicações Práticas */}
      <Section
        title="Aplicações Práticas"
        description="Exemplos de uso de ícones em componentes comuns."
      >
        <div className="space-y-8">
          {/* Botões com Ícones */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Botões com Ícones</h4>
            <ExampleBlock>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md font-medium">
                  <Plus className="w-5 h-5" />
                  Adicionar
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))] rounded-md font-medium">
                  <Download className="w-5 h-5" />
                  Download
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[hsl(var(--border-default))] text-[hsl(var(--text-emphasis))] rounded-md font-medium">
                  Compartilhar
                  <Share className="w-5 h-5" />
                </button>
                <button className="p-2.5 bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))] rounded-md">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </ExampleBlock>
          </div>

          {/* Input com Ícone */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Input com Ícone</h4>
            <ExampleBlock>
              <div className="w-full max-w-md space-y-3">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--text-muted))]" />
                  <input
                    type="text"
                    placeholder="Buscar..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-[hsl(var(--border-default))] rounded-md outline-none"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--text-muted))]" />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full pl-12 pr-4 py-3 bg-white border border-[hsl(var(--border-default))] rounded-md outline-none"
                  />
                </div>
              </div>
            </ExampleBlock>
          </div>

          {/* Navegação */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Menu de Navegação</h4>
            <ExampleBlock>
              <div className="bg-[hsl(var(--background-secondary))] rounded-md shadow-sm p-4 max-w-xs w-full">
                <nav className="space-y-1">
                  <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md">
                    <Home className="w-5 h-5" />
                    <span className="text-sm font-medium">Início</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-[hsl(var(--text-label))] hover:bg-[hsl(var(--background-primary))] rounded-md transition-colors">
                    <User className="w-5 h-5" />
                    <span className="text-sm font-medium">Perfil</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-[hsl(var(--text-label))] hover:bg-[hsl(var(--background-primary))] rounded-md transition-colors">
                    <Settings className="w-5 h-5" />
                    <span className="text-sm font-medium">Configurações</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-[hsl(var(--text-label))] hover:bg-[hsl(var(--background-primary))] rounded-md transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="text-sm font-medium">Notificações</span>
                    <span className="ml-auto bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] text-xs px-2 py-0.5 rounded-full">
                      3
                    </span>
                  </a>
                </nav>
              </div>
            </ExampleBlock>
          </div>

          {/* Cards com Ícones */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Feature Cards</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
                <div className="w-12 h-12 bg-[hsl(var(--action-primary)/0.1)] rounded-md flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                </div>
                <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Crescimento</h4>
                <p className="text-sm text-[hsl(var(--text-label))]">
                  Aumente suas vendas com nossa plataforma
                </p>
              </div>

              <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
                <div className="w-12 h-12 bg-[hsl(var(--action-primary)/0.1)] rounded-md flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                </div>
                <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Segurança</h4>
                <p className="text-sm text-[hsl(var(--text-label))]">
                  Proteção completa dos seus dados
                </p>
              </div>

              <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
                <div className="w-12 h-12 bg-[hsl(var(--action-primary)/0.1)] rounded-md flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                </div>
                <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Qualidade</h4>
                <p className="text-sm text-[hsl(var(--text-label))]">
                  Excelência em cada detalhe
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para aplicação de ícones no Design System."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use ícones para reforçar significado do texto</li>
              <li>• Mantenha tamanho proporcional ao contexto</li>
              <li>• Use cores semânticas (primary, error, success)</li>
              <li>• Alinhe ícones verticalmente com texto</li>
              <li>• Use aria-label quando ícone for único conteúdo</li>
              <li>• Teste legibilidade em diferentes tamanhos</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use ícones decorativos sem significado</li>
              <li>• Não misture estilos de ícones diferentes</li>
              <li>• Não use ícones muito pequenos (&lt; 16px)</li>
              <li>• Não sobrecarregue a interface com muitos ícones</li>
              <li>• Não deixe ícones sem contraste adequado</li>
              <li>• Não use ícones como único indicador de ação</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

