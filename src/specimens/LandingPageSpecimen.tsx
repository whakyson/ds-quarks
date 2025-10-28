import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemInput } from '../components/DesignSystemInput';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemAvatar } from '../components/DesignSystemAvatar';
import { toast } from '../components/DesignSystemToast';
import { 
  Zap, 
  Sun, 
  TrendingUp, 
  Shield, 
  Leaf, 
  DollarSign,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Star,
  Quote
} from 'lucide-react';

export function LandingPageSpecimen() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensagem enviada! Entraremos em contato em breve.');
    setEmail('');
  };

  return (
    <DocumentationBlock
      title="Landing Page Specimen"
      technicalName="Landing Page Template"
      category="Specimens"
      description="Template completo de Landing Page para QUARKS +Energia usando todos os componentes do Design System."
    >
      <Section title="Preview Completo">
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] -m-6">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[hsl(var(--quarks-orange-50))] to-white dark:from-orange-950/10 dark:to-[hsl(var(--background-primary))]">
              {/* Header/Nav */}
              <nav className="px-6 py-4 border-b border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))]/80 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center">
                      <Zap className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
                    </div>
                    <div>
                      <h1 className="text-[hsl(var(--text-emphasis))] font-semibold text-lg">QUARKS</h1>
                      <p className="text-xs text-[hsl(var(--text-muted))]">+Energia</p>
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-6">
                    <button className="text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] transition-colors">
                      Soluções
                    </button>
                    <button className="text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] transition-colors">
                      Como Funciona
                    </button>
                    <button className="text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] transition-colors">
                      Depoimentos
                    </button>
                    <button className="text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] transition-colors">
                      Contato
                    </button>
                  </div>

                  <DesignSystemButton size="sm">
                    Solicitar Orçamento
                  </DesignSystemButton>
                </div>
              </nav>

              {/* Hero Content */}
              <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Column */}
                  <div className="space-y-6">
                    <DesignSystemBadge variant="primary" className="inline-flex">
                      <Leaf className="w-3 h-3 mr-1" />
                      Energia Limpa e Renovável
                    </DesignSystemBadge>

                    <h1 className="text-5xl text-[hsl(var(--text-emphasis))]">
                      Transforme Sol em Economia
                    </h1>

                    <p className="text-xl text-[hsl(var(--text-label))] leading-relaxed">
                      Reduza até <span className="text-[hsl(var(--action-primary))] font-semibold">95% da sua conta de luz</span> com 
                      energia solar. Investimento que se paga em até 5 anos.
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <DesignSystemButton size="lg" leftIcon={<Zap className="w-5 h-5" />}>
                        Calcular Economia
                      </DesignSystemButton>
                      <DesignSystemButton variant="outline" size="lg" leftIcon={<Phone className="w-5 h-5" />}>
                        Falar com Especialista
                      </DesignSystemButton>
                    </div>

                    {/* Quick Stats */}
                    <div className="flex flex-wrap gap-8 pt-6">
                      <div>
                        <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold">1.200+</p>
                        <p className="text-sm text-[hsl(var(--text-label))]">Projetos</p>
                      </div>
                      <div>
                        <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold">98%</p>
                        <p className="text-sm text-[hsl(var(--text-label))]">Satisfação</p>
                      </div>
                      <div>
                        <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold">15MW</p>
                        <p className="text-sm text-[hsl(var(--text-label))]">Instalados</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Visual */}
                  <div className="relative">
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center shadow-2xl">
                      <Sun className="w-64 h-64 text-[hsl(var(--text-on-primary))] opacity-20" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-[hsl(var(--text-on-primary))]">
                          <p className="text-7xl font-bold">95%</p>
                          <p className="text-2xl mt-2">Economia</p>
                        </div>
                      </div>
                    </div>

                    {/* Floating Card */}
                    <DesignSystemCard className="absolute -bottom-6 -left-6 shadow-xl">
                      <div className="p-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                        </div>
                        <div>
                          <p className="text-sm text-[hsl(var(--text-label))]">Economia Média</p>
                          <p className="text-xl text-[hsl(var(--text-emphasis))] font-semibold">R$ 850/mês</p>
                        </div>
                      </div>
                    </DesignSystemCard>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6 bg-[hsl(var(--background-primary))]">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-4xl text-[hsl(var(--text-emphasis))] mb-4">
                    Por que escolher QUARKS?
                  </h2>
                  <p className="text-xl text-[hsl(var(--text-label))] max-w-2xl mx-auto">
                    Soluções completas em energia solar com tecnologia de ponta e suporte especializado
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      icon: <DollarSign className="w-6 h-6" />,
                      title: 'Economia Real',
                      description: 'Reduza até 95% da sua conta de luz. ROI em até 5 anos.',
                      color: 'green',
                    },
                    {
                      icon: <Shield className="w-6 h-6" />,
                      title: 'Garantia Total',
                      description: 'Painéis com 25 anos de garantia. Instalação certificada.',
                      color: 'blue',
                    },
                    {
                      icon: <Zap className="w-6 h-6" />,
                      title: 'Tecnologia',
                      description: 'Equipamentos de última geração. Máxima eficiência.',
                      color: 'orange',
                    },
                    {
                      icon: <Leaf className="w-6 h-6" />,
                      title: 'Sustentável',
                      description: 'Energia 100% limpa e renovável. Contribua com o planeta.',
                      color: 'green',
                    },
                    {
                      icon: <CheckCircle className="w-6 h-6" />,
                      title: 'Suporte Completo',
                      description: 'Acompanhamento técnico. Monitoramento remoto.',
                      color: 'blue',
                    },
                    {
                      icon: <TrendingUp className="w-6 h-6" />,
                      title: 'Valorização',
                      description: 'Seu imóvel valoriza até 30% com sistema solar.',
                      color: 'orange',
                    },
                  ].map((feature, idx) => (
                    <DesignSystemCard key={idx} hover>
                      <div className="p-6">
                        <div className={`w-12 h-12 rounded-lg bg-${feature.color}-100 dark:bg-${feature.color}-950/30 flex items-center justify-center mb-4`}>
                          <div className={`text-${feature.color}-600`}>
                            {feature.icon}
                          </div>
                        </div>
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-[hsl(var(--text-label))] text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </DesignSystemCard>
                  ))}
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-6 bg-[hsl(var(--background-secondary))]">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-4xl text-[hsl(var(--text-emphasis))] mb-4">
                    Como Funciona
                  </h2>
                  <p className="text-xl text-[hsl(var(--text-label))]">
                    Do primeiro contato até a economia na sua conta
                  </p>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                  {[
                    { step: '01', title: 'Consulta Gratuita', description: 'Análise do seu consumo e dimensionamento' },
                    { step: '02', title: 'Projeto Personalizado', description: 'Desenvolvemos solução sob medida' },
                    { step: '03', title: 'Instalação Rápida', description: 'Equipe certificada. 2-5 dias.' },
                    { step: '04', title: 'Economia Garantida', description: 'Comece a economizar imediatamente' },
                  ].map((item, idx) => (
                    <div key={idx} className="text-center">
                      <div className="w-16 h-16 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                        {item.step}
                      </div>
                      <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[hsl(var(--text-label))]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 px-6 bg-[hsl(var(--background-primary))]">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-4xl text-[hsl(var(--text-emphasis))] mb-4">
                    O que dizem nossos clientes
                  </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      name: 'João Silva',
                      role: 'Residencial',
                      avatar: 'user1',
                      text: 'Minha conta caiu de R$ 450 para R$ 40! Investimento que já se pagou.',
                      rating: 5,
                    },
                    {
                      name: 'Maria Santos',
                      role: 'Comercial',
                      avatar: 'user2',
                      text: 'Instalação rápida e profissional. Suporte excepcional.',
                      rating: 5,
                    },
                    {
                      name: 'Pedro Costa',
                      role: 'Industrial',
                      avatar: 'user3',
                      text: 'ROI em 4 anos. Melhor investimento que fizemos na empresa.',
                      rating: 5,
                    },
                  ].map((testimonial, idx) => (
                    <DesignSystemCard key={idx}>
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <DesignSystemAvatar
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${testimonial.avatar}`}
                            size="md"
                          />
                          <div>
                            <p className="text-[hsl(var(--text-emphasis))] font-medium">
                              {testimonial.name}
                            </p>
                            <p className="text-sm text-[hsl(var(--text-muted))]">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-1 mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>

                        <Quote className="w-8 h-8 text-[hsl(var(--text-muted))] mb-2" />
                        <p className="text-[hsl(var(--text-label))] leading-relaxed">
                          {testimonial.text}
                        </p>
                      </div>
                    </DesignSystemCard>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))]">
              <div className="max-w-4xl mx-auto text-center text-[hsl(var(--text-on-primary))]">
                <h2 className="text-4xl mb-4">
                  Pronto para começar a economizar?
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Solicite um orçamento gratuito e descubra quanto você pode economizar
                </p>

                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                  <div className="flex gap-2">
                    <DesignSystemInput
                      type="email"
                      placeholder="Seu melhor email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1"
                      required
                    />
                    <DesignSystemButton
                      type="submit"
                      variant="outline"
                      className="!bg-white !text-[hsl(var(--action-primary))] hover:!bg-white/90"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Enviar
                    </DesignSystemButton>
                  </div>
                </form>

                <p className="text-sm mt-4 opacity-75">
                  Resposta em até 24 horas. Sem compromisso.
                </p>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 bg-[hsl(var(--background-primary))] border-t border-[hsl(var(--border-default))]">
              <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center">
                        <Zap className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
                      </div>
                      <div>
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">QUARKS</h3>
                        <p className="text-xs text-[hsl(var(--text-muted))]">+Energia</p>
                      </div>
                    </div>
                    <p className="text-sm text-[hsl(var(--text-label))]">
                      Energia solar que transforma vidas
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[hsl(var(--text-emphasis))] font-semibold mb-3">Soluções</h4>
                    <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Residencial</a></li>
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Comercial</a></li>
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Industrial</a></li>
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Rural</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[hsl(var(--text-emphasis))] font-semibold mb-3">Empresa</h4>
                    <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Sobre Nós</a></li>
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Projetos</a></li>
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Blog</a></li>
                      <li><a href="#" className="hover:text-[hsl(var(--action-primary))]">Contato</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[hsl(var(--text-emphasis))] font-semibold mb-3">Contato</h4>
                    <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                      <li className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        (11) 9999-9999
                      </li>
                      <li className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        contato@quarks.com
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        São Paulo, SP
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-8 border-t border-[hsl(var(--border-default))] text-center text-sm text-[hsl(var(--text-muted))]">
                  <p>© 2025 QUARKS +Energia. Todos os direitos reservados.</p>
                </div>
              </div>
            </footer>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes usados:</strong> Button, Card, Input, Badge, Avatar, Navigation, Forms, Grid Layouts
          </p>
        </div>
      </Section>

      <Section title="Seções da Landing Page">
        <div className="space-y-4">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">1. Hero Section</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Título impactante, CTA principal, stats rápidas e visual de economia
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">2. Features</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              6 cards com benefícios principais (Economia, Garantia, Tecnologia, etc)
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">3. How It Works</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              4 passos numerados do processo de instalação
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">4. Testimonials</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              3 depoimentos com avatares, ratings e textos
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">5. CTA Section</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Formulário de captura de email com background gradiente laranja
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">6. Footer</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Logo, links de navegação, informações de contato
            </p>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}





