import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Home, Palette, Layers, Grid3x3, Sparkles, FileText, BookOpen, Menu, X, Settings } from 'lucide-react';

interface NavigationItem {
  id: string;
  label: string;
  technical?: string;
  icon?: React.ReactNode;
  children?: NavigationItem[];
}

const navigationStructure: NavigationItem[] = [
  {
    id: 'home',
    label: 'Início',
    icon: <Home className="w-4 h-4" />,
  },
  {
    id: 'foundation',
    label: 'Fundamentos',
    technical: 'Foundation',
    icon: <Palette className="w-4 h-4" />,
    children: [
      { id: 'tokens', label: 'Tokens e Variáveis', technical: 'Tokens' },
      { id: 'colors', label: 'Cores', technical: 'Colors' },
      { id: 'typography', label: 'Tipografia', technical: 'Typography' },
      { id: 'spacing', label: 'Espaçamentos', technical: 'Spacing' },
      { id: 'responsive', label: 'Responsividade', technical: 'Responsive' },
      { id: 'elevation', label: 'Elevação e Sombras', technical: 'Elevation' },
      { id: 'radius', label: 'Arredondamentos', technical: 'Radius' },
      { id: 'icons', label: 'Ícones', technical: 'Icons' },
    ],
  },
  {
    id: 'components',
    label: 'Componentes',
    technical: 'Components',
    icon: <Layers className="w-4 h-4" />,
    children: [
      { id: 'button', label: 'Botão', technical: 'Button' },
      { id: 'input', label: 'Campo de Texto', technical: 'Input' },
      { id: 'card', label: 'Cartão', technical: 'Card' },
      { id: 'badge', label: 'Etiqueta', technical: 'Badge' },
      { id: 'progress', label: 'Barra de Progresso', technical: 'Progress' },
      { id: 'widget', label: 'Widget', technical: 'Widget' },
      { id: 'checkbox', label: 'Caixa de Seleção', technical: 'Checkbox' },
      { id: 'select', label: 'Seletor', technical: 'Select' },
      { id: 'switch', label: 'Interruptor', technical: 'Switch' },
      { id: 'radio', label: 'Botão de Rádio', technical: 'Radio' },
      { id: 'slider', label: 'Controle Deslizante', technical: 'Slider' },
      { id: 'tabs', label: 'Abas', technical: 'Tabs' },
      { id: 'accordion', label: 'Acordeão', technical: 'Accordion' },
      { id: 'dialog', label: 'Diálogo', technical: 'Dialog' },
      { id: 'alert', label: 'Alerta', technical: 'Alert' },
      { id: 'toast', label: 'Notificação', technical: 'Toast' },
      { id: 'tooltip', label: 'Dica', technical: 'Tooltip' },
      { id: 'dropdown', label: 'Menu Suspenso', technical: 'Dropdown' },
      { id: 'table', label: 'Tabela', technical: 'Table' },
      { id: 'textarea', label: 'Área de Texto', technical: 'Textarea' },
      { id: 'avatar', label: 'Avatar', technical: 'Avatar' },
      { id: 'pagination', label: 'Paginação', technical: 'Pagination' },
      { id: 'breadcrumb', label: 'Breadcrumb', technical: 'Breadcrumb' },
      { id: 'skeleton', label: 'Skeleton', technical: 'Skeleton' },
      { id: 'stepper', label: 'Stepper', technical: 'Stepper' },
      { id: 'fileupload', label: 'Upload de Arquivos', technical: 'File Upload' },
    ],
  },
  {
    id: 'patterns',
    label: 'Padrões',
    technical: 'Patterns',
    icon: <Grid3x3 className="w-4 h-4" />,
    children: [
      { id: 'patterns-forms', label: 'Formulários', technical: 'Forms Patterns' },
      { id: 'patterns-navigation', label: 'Navegação', technical: 'Navigation Patterns' },
      { id: 'patterns-datadisplay', label: 'Exibição de Dados', technical: 'Data Display' },
      { id: 'patterns-dashboard', label: 'Dashboards', technical: 'Dashboard Patterns' },
      { id: 'patterns-ecommerce', label: 'E-commerce', technical: 'E-commerce Patterns' },
    ],
  },
  {
    id: 'specimens',
    label: 'Exemplos',
    technical: 'Specimens',
    icon: <Sparkles className="w-4 h-4" />,
    children: [
      { id: 'specimen-landing', label: 'Landing Page', technical: 'Landing Page' },
      { id: 'specimen-dashboard', label: 'Dashboard Solar', technical: 'Dashboard' },
      { id: 'specimen-calculadora', label: 'Calculadora Solar', technical: 'Calculator' },
      { id: 'specimen-portal', label: 'Portal do Cliente', technical: 'Client Portal' },
    ],
  },
  {
    id: 'guidelines',
    label: 'Diretrizes',
    technical: 'Guidelines',
    icon: <BookOpen className="w-4 h-4" />,
    children: [
      { id: 'principles', label: 'Princípios de Design' },
      { id: 'accessibility', label: 'Acessibilidade' },
      { id: 'writing', label: 'Guia de Escrita' },
      { id: 'best-practices', label: 'Melhores Práticas' },
    ],
  },
  {
    id: 'config-manager',
    label: 'Gerenciador de Config',
    technical: 'Config Manager',
    icon: <Settings className="w-4 h-4" />,
  },
];

interface DSNavigationProps {
  currentPage: string;
  onNavigate: (pageId: string) => void;
}

export function DSNavigation({ currentPage, onNavigate }: DSNavigationProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['foundation', 'components']);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleNavigate = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 rounded-md bg-[hsl(var(--background-secondary))] shadow-lg hover:shadow-xl transition-shadow"
      >
        {mobileMenuOpen ? (
          <X className="w-5 h-5 text-[hsl(var(--text-emphasis))]" />
        ) : (
          <Menu className="w-5 h-5 text-[hsl(var(--text-emphasis))]" />
        )}
      </button>

      {/* Navigation Sidebar */}
      <nav
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-72 bg-[hsl(var(--background-secondary))] 
          shadow-xl overflow-y-auto z-40
          transition-transform duration-300 lg:translate-x-0
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[hsl(var(--background-secondary))] p-6 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary))] flex items-center justify-center shadow-sm">
              <FileText className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
            </div>
            <div>
              <div className="font-medium text-[hsl(var(--text-emphasis))]">
                Engenharia Humana
              </div>
              <div className="text-xs text-[hsl(var(--text-label))]">
                QUARKS Design System
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="p-4 space-y-1">
          {navigationStructure.map((item) => (
            <NavigationSection
              key={item.id}
              item={item}
              currentPage={currentPage}
              expanded={expandedSections.includes(item.id)}
              onToggle={() => toggleSection(item.id)}
              onNavigate={handleNavigate}
            />
          ))}
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

interface NavigationSectionProps {
  item: NavigationItem;
  currentPage: string;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: (pageId: string) => void;
}

function NavigationSection({
  item,
  currentPage,
  expanded,
  onToggle,
  onNavigate,
}: NavigationSectionProps) {
  const hasChildren = item.children && item.children.length > 0;
  const isActive = currentPage === item.id;

  if (!hasChildren) {
    return (
      <button
        onClick={() => onNavigate(item.id)}
        className={`
          w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-left transition-all
          ${isActive
            ? 'bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] font-medium shadow-sm'
            : 'text-[hsl(var(--text-label))] hover:bg-[hsl(var(--background-primary))] hover:text-[hsl(var(--text-emphasis))]'
          }
        `}
      >
        {item.icon}
        <span className="flex-1 text-sm">{item.label}</span>
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-left transition-colors text-[hsl(var(--text-emphasis))] hover:bg-[hsl(var(--background-primary))]"
      >
        {item.icon}
        <span className="flex-1 text-sm font-medium">{item.label}</span>
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-[hsl(var(--text-muted))]" />
        ) : (
          <ChevronRight className="w-4 h-4 text-[hsl(var(--text-muted))]" />
        )}
      </button>
      
      {expanded && (
        <div className="mt-1 ml-7 space-y-0.5">
          {item.children!.map((child) => (
            <button
              key={child.id}
              onClick={() => onNavigate(child.id)}
              className={`
                w-full flex items-center justify-between px-4 py-2.5 rounded-md text-left transition-all text-sm
                ${currentPage === child.id
                  ? 'bg-[hsl(var(--action-primary)/0.12)] text-[hsl(var(--action-primary))] font-medium'
                  : 'text-[hsl(var(--text-label))] hover:bg-[hsl(var(--background-primary))] hover:text-[hsl(var(--text-emphasis))]'
                }
              `}
            >
              <span>{child.label}</span>
              {child.technical && (
                <span className="text-xs text-[hsl(var(--text-muted))]">
                  {child.technical}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}



