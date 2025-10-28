import { useState } from 'react';
import { DSNavigation } from './shared/DSNavigation';
import { HomePage } from './foundation/HomePage';
import { TokensPage } from './foundation/TokensPage';
import { ColorsPage } from './foundation/ColorsPage';
import { TypographyPage } from './foundation/TypographyPage';
import { SpacingPage } from './foundation/SpacingPage';
import { ResponsivePage } from './foundation/ResponsivePage';
import { ElevationPage } from './foundation/ElevationPage';
import { RadiusPage } from './foundation/RadiusPage';
import { IconsPage } from './foundation/IconsPage';
import { ButtonPage } from './components-docs/ButtonPage';
import { CardPage } from './components-docs/CardPage';
import { InputPage } from './components-docs/InputPage';
import { BadgePage } from './components-docs/BadgePage';
import { ProgressBarPage } from './components-docs/ProgressBarPage';
import { WidgetPage } from './components-docs/WidgetPage';
import { CheckboxPage } from './components-docs/CheckboxPage';
import { SwitchPage } from './components-docs/SwitchPage';
import { RadioPage } from './components-docs/RadioPage';
import { SelectPage } from './components-docs/SelectPage';
import { SliderPage } from './components-docs/SliderPage';
import { TabsPage } from './components-docs/TabsPage';
import { AccordionPage } from './components-docs/AccordionPage';
import { DialogPage } from './components-docs/DialogPage';
import { AlertPage } from './components-docs/AlertPage';
import { ToastPage } from './components-docs/ToastPage';
import { TooltipPage } from './components-docs/TooltipPage';
import { TextareaPage } from './components-docs/TextareaPage';
import { AvatarPage } from './components-docs/AvatarPage';
import { DropdownPage } from './components-docs/DropdownPage';
import { TablePage } from './components-docs/TablePage';
import { PaginationPage } from './components-docs/PaginationPage';
import { BreadcrumbPage } from './components-docs/BreadcrumbPage';
import { SkeletonPage } from './components-docs/SkeletonPage';
import { StepperPage } from './components-docs/StepperPage';
import { FileUploadPage } from './components-docs/FileUploadPage';
import { PatternsFormsPage } from './patterns/PatternsFormsPage';
import { PatternsNavigationPage } from './patterns/PatternsNavigationPage';
import { PatternsDataDisplayPage } from './patterns/PatternsDataDisplayPage';
import { PatternsDashboardPage } from './patterns/PatternsDashboardPage';
import { PatternsEcommercePage } from './patterns/PatternsEcommercePage';
import { LandingPageSpecimen } from './specimens/LandingPageSpecimen';
import { DashboardSpecimen } from './specimens/DashboardSpecimen';
import { CalculadoraSpecimen } from './specimens/CalculadoraSpecimen';
import { PortalClienteSpecimen } from './specimens/PortalClienteSpecimen';
import { DSConfigManager } from './components/DSConfigManager';
import { DSPageEditor } from './components/DSPageEditor';
import { PrinciplesPage } from './guidelines/PrinciplesPage';
import { AccessibilityPage } from './guidelines/AccessibilityPage';
import { WritingPage } from './guidelines/WritingPage';
import { BestPracticesPage } from './guidelines/BestPracticesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'tokens':
        return <TokensPage />;
      case 'colors':
        return <ColorsPage />;
      case 'typography':
        return <TypographyPage />;
      case 'spacing':
        return <SpacingPage />;
      case 'responsive':
        return <ResponsivePage />;
      case 'elevation':
        return <ElevationPage />;
      case 'radius':
        return <RadiusPage />;
      case 'icons':
        return <IconsPage />;
      case 'button':
        return <ButtonPage />;
      case 'card':
        return <CardPage />;
      case 'input':
        return <InputPage />;
      case 'badge':
        return <BadgePage />;
      case 'progress':
        return <ProgressBarPage />;
      case 'widget':
        return <WidgetPage />;
      case 'checkbox':
        return <CheckboxPage />;
      case 'switch':
        return <SwitchPage />;
      case 'radio':
        return <RadioPage />;
      case 'select':
        return <SelectPage />;
      case 'slider':
        return <SliderPage />;
      case 'tabs':
        return <TabsPage />;
      case 'accordion':
        return <AccordionPage />;
      case 'dialog':
        return <DialogPage />;
      case 'alert':
        return <AlertPage />;
      case 'toast':
        return <ToastPage />;
      case 'tooltip':
        return <TooltipPage />;
      case 'textarea':
        return <TextareaPage />;
      case 'avatar':
        return <AvatarPage />;
      case 'dropdown':
        return <DropdownPage />;
      case 'table':
        return <TablePage />;
      case 'pagination':
        return <PaginationPage />;
      case 'breadcrumb':
        return <BreadcrumbPage />;
      case 'skeleton':
        return <SkeletonPage />;
      case 'stepper':
        return <StepperPage />;
      case 'fileupload':
        return <FileUploadPage />;
      // Patterns
      case 'patterns-forms':
        return <PatternsFormsPage />;
      case 'patterns-navigation':
        return <PatternsNavigationPage />;
      case 'patterns-datadisplay':
        return <PatternsDataDisplayPage />;
      case 'patterns-dashboard':
        return <PatternsDashboardPage />;
      case 'patterns-ecommerce':
        return <PatternsEcommercePage />;
      // Specimens
      case 'specimen-landing':
        return <LandingPageSpecimen />;
      case 'specimen-dashboard':
        return <DashboardSpecimen />;
      case 'specimen-calculadora':
        return <CalculadoraSpecimen />;
      case 'specimen-portal':
        return <PortalClienteSpecimen />;
      // Config Manager
      case 'config-manager':
        return <DSConfigManager />;
      // Guidelines
      case 'principles':
        return <PrinciplesPage />;
      case 'accessibility':
        return <AccessibilityPage />;
      case 'writing':
        return <WritingPage />;
      case 'best-practices':
        return <BestPracticesPage />;
      // Adicionar mais páginas aqui conforme implementadas
      default:
        return (
          <div className="text-center py-20">
            <h2 className="text-h2 mb-4">
              Página em Desenvolvimento
            </h2>
            <p className="text-body text-[hsl(var(--text-caption))]">
              Esta seção será implementada em breve.
            </p>
            <button
              onClick={() => setCurrentPage('home')}
              className="mt-6 px-6 py-3 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--action-primary-foreground))] hover:bg-[hsl(var(--action-primary-hover))] transition-colors"
            >
              Voltar ao Início
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[hsl(var(--background-primary))]">
      {/* Sidebar Navigation */}
      <DSNavigation currentPage={currentPage} onNavigate={setCurrentPage} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-0 overflow-y-auto">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
          {renderPage()}
        </div>
      </main>

      {/* Page Editor with AI - Floating */}
      <DSPageEditor />
    </div>
  );
}
