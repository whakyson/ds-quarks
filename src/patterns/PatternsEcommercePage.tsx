import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemInput } from '../components/DesignSystemInput';
import { DesignSystemSelect } from '../components/DesignSystemSelect';
import { DesignSystemCheckbox } from '../components/DesignSystemCheckbox';
import { DesignSystemStepper, StepperNavigation } from '../components/DesignSystemStepper';
import { toast } from '../components/DesignSystemToast';
import { ShoppingCart, Heart, Star, Truck, Shield, CreditCard, Zap, Sun, CheckCircle } from 'lucide-react';

export function PatternsEcommercePage() {
  const [quantity, setQuantity] = useState(1);
  const [checkoutStep, setCheckoutStep] = useState(0);

  const checkoutSteps = [
    { id: '1', label: 'Carrinho', description: 'Revisar itens' },
    { id: '2', label: 'Entrega', description: 'Endereço' },
    { id: '3', label: 'Pagamento', description: 'Finalizar' },
  ];

  return (
    <DocumentationBlock
      title="E-commerce Patterns"
      technicalName="Padrões de E-commerce"
      category="Patterns"
      description="Padrões para lojas online incluindo product cards, carrinho, checkout e produto detalhes para QUARKS."
    >
      <Section title="Product Cards Grid">
        <ExampleBlock>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Kit Solar 5.4 kWp',
                price: 'R$ 28.500',
                oldPrice: 'R$ 32.000',
                badge: '-11%',
                rating: 4.8,
                reviews: 124,
                image: <Sun className="w-16 h-16 text-[hsl(var(--action-primary))]" />,
              },
              {
                title: 'Inversor 10kW',
                price: 'R$ 8.500',
                oldPrice: null,
                badge: 'Novo',
                rating: 4.9,
                reviews: 89,
                image: <Zap className="w-16 h-16 text-[hsl(var(--action-primary))]" />,
              },
              {
                title: 'Painel Solar 550W',
                price: 'R$ 850',
                oldPrice: 'R$ 950',
                badge: '-10%',
                rating: 4.7,
                reviews: 256,
                image: <Sun className="w-16 h-16 text-[hsl(var(--action-primary))]" />,
              },
            ].map((product, idx) => (
              <DesignSystemCard key={idx} hover>
                <div className="relative">
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 right-4 z-10">
                      <DesignSystemBadge
                        variant={product.badge.includes('%') ? 'danger' : 'primary'}
                        size="sm"
                      >
                        {product.badge}
                      </DesignSystemBadge>
                    </div>
                  )}

                  {/* Image */}
                  <div className="aspect-square bg-gradient-to-br from-[hsl(var(--quarks-orange-100))] to-[hsl(var(--quarks-orange-50))] dark:from-orange-950/30 dark:to-[hsl(var(--action-primary-hover))]/20 rounded-t-lg flex items-center justify-center">
                    {product.image}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">{product.title}</h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-[hsl(var(--text-label))]">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">
                        {product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-sm text-[hsl(var(--text-muted))] line-through">
                          {product.oldPrice}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <DesignSystemButton fullWidth leftIcon={<ShoppingCart className="w-4 h-4" />}>
                        Adicionar
                      </DesignSystemButton>
                      <DesignSystemButton variant="outline" size="md" className="!px-3">
                        <Heart className="w-4 h-4" />
                      </DesignSystemButton>
                    </div>
                  </div>
                </div>
              </DesignSystemCard>
            ))}
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Card (hover), Badge (desconto/novo), Button (fullWidth + icon), Star rating
          </p>
        </div>
      </Section>

      <Section title="Product Details">
        <ExampleBlock>
          <DesignSystemCard className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              {/* Image */}
              <div>
                <div className="aspect-square bg-gradient-to-br from-[hsl(var(--quarks-orange-100))] to-[hsl(var(--quarks-orange-50))] dark:from-orange-950/30 dark:to-[hsl(var(--action-primary-hover))]/20 rounded-lg flex items-center justify-center mb-4">
                  <Sun className="w-32 h-32 text-[hsl(var(--action-primary))]" />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="aspect-square bg-[hsl(var(--background-secondary))] rounded-lg flex items-center justify-center cursor-pointer hover:ring-2 ring-[hsl(var(--action-primary))]"
                    >
                      <Sun className="w-8 h-8 text-[hsl(var(--action-primary))]" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div>
                <DesignSystemBadge variant="success" size="sm" className="mb-3">
                  Em Estoque
                </DesignSystemBadge>

                <h1 className="text-[hsl(var(--text-emphasis))] text-3xl mb-2">Kit Solar Residencial 5.4 kWp</h1>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <span className="text-sm text-[hsl(var(--text-label))]">4.8 (124 avaliações)</span>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl text-[hsl(var(--text-emphasis))] font-semibold">R$ 28.500</span>
                  <span className="text-xl text-[hsl(var(--text-muted))] line-through">R$ 32.000</span>
                  <DesignSystemBadge variant="danger">-11%</DesignSystemBadge>
                </div>

                <p className="text-[hsl(var(--text-label))] mb-6 leading-relaxed">
                  Kit completo para geração de energia solar residencial. Inclui 12 painéis de 450W, 
                  inversor de 5kW, estruturas de fixação e todos os cabos necessários.
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-[hsl(var(--text-label))]">
                    <Sun className="w-4 h-4 text-[hsl(var(--action-primary))]" />
                    12 Painéis 450W
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[hsl(var(--text-label))]">
                    <Zap className="w-4 h-4 text-[hsl(var(--action-primary))]" />
                    Inversor 5kW
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[hsl(var(--text-label))]">
                    <Truck className="w-4 h-4 text-[hsl(var(--action-primary))]" />
                    Frete Grátis
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[hsl(var(--text-label))]">
                    <Shield className="w-4 h-4 text-[hsl(var(--action-primary))]" />
                    Garantia 25 anos
                  </div>
                </div>

                {/* Quantity */}
                <div className="mb-6">
                  <label className="block text-sm text-[hsl(var(--text-label))] mb-2">Quantidade</label>
                  <div className="flex items-center gap-3">
                    <DesignSystemButton
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </DesignSystemButton>
                    <span className="text-[hsl(var(--text-emphasis))] font-medium w-12 text-center">
                      {quantity}
                    </span>
                    <DesignSystemButton
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </DesignSystemButton>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <DesignSystemButton
                    fullWidth
                    leftIcon={<ShoppingCart className="w-4 h-4" />}
                    onClick={() => toast.success('Adicionado ao carrinho!')}
                  >
                    Adicionar ao Carrinho
                  </DesignSystemButton>
                  <DesignSystemButton variant="outline" className="!px-4">
                    <Heart className="w-5 h-5" />
                  </DesignSystemButton>
                </div>
              </div>
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Shopping Cart">
        <ExampleBlock>
          <DesignSystemCard className="max-w-4xl mx-auto">
            <div className="p-8">
              <h2 className="text-[hsl(var(--text-emphasis))] text-2xl mb-6">Carrinho de Compras</h2>

              <div className="space-y-4 mb-6">
                {[
                  { name: 'Kit Solar 5.4 kWp', price: 28500, qty: 1, image: <Sun className="w-10 h-10 text-[hsl(var(--action-primary))]" /> },
                  { name: 'Inversor 10kW', price: 8500, qty: 2, image: <Zap className="w-10 h-10 text-[hsl(var(--action-primary))]" /> },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-[hsl(var(--background-secondary))] rounded-lg"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-[hsl(var(--quarks-orange-100))] to-[hsl(var(--quarks-orange-50))] dark:from-orange-950/30 dark:to-[hsl(var(--action-primary-hover))]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.image}
                    </div>

                    <div className="flex-1">
                      <h4 className="text-[hsl(var(--text-emphasis))] font-medium mb-1">{item.name}</h4>
                      <p className="text-sm text-[hsl(var(--text-label))]">
                        R$ {item.price.toLocaleString('pt-BR')} × {item.qty}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[hsl(var(--text-emphasis))] font-semibold">
                        R$ {(item.price * item.qty).toLocaleString('pt-BR')}
                      </p>
                      <button className="text-sm text-red-600 hover:underline mt-1">Remover</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="border-t border-[hsl(var(--border-default))] pt-6 space-y-3">
                <div className="flex justify-between text-[hsl(var(--text-label))]">
                  <span>Subtotal</span>
                  <span>R$ 45.500</span>
                </div>
                <div className="flex justify-between text-[hsl(var(--text-label))]">
                  <span>Frete</span>
                  <span className="text-[hsl(var(--action-primary))]">Grátis</span>
                </div>
                <div className="flex justify-between text-xl text-[hsl(var(--text-emphasis))] font-semibold pt-3 border-t border-[hsl(var(--border-default))]">
                  <span>Total</span>
                  <span>R$ 45.500</span>
                </div>
              </div>

              <DesignSystemButton
                fullWidth
                className="mt-6"
                leftIcon={<CreditCard className="w-4 h-4" />}
                onClick={() => toast.success('Iniciando checkout...')}
              >
                Finalizar Compra
              </DesignSystemButton>
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Checkout Flow">
        <ExampleBlock>
          <DesignSystemCard className="max-w-3xl mx-auto">
            <div className="p-8">
              <h2 className="text-[hsl(var(--text-emphasis))] text-2xl mb-6">Finalizar Compra</h2>

              <DesignSystemStepper steps={checkoutSteps} currentStep={checkoutStep} />

              <div className="mt-8 min-h-[300px]">
                {checkoutStep === 0 && (
                  <div className="text-center py-8 text-[hsl(var(--text-label))]">
                    Revisar itens do carrinho...
                  </div>
                )}

                {checkoutStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Endereço de Entrega</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <DesignSystemInput placeholder="CEP" />
                      <DesignSystemInput placeholder="Cidade" />
                      <DesignSystemInput placeholder="Rua" className="md:col-span-2" />
                      <DesignSystemInput placeholder="Número" />
                      <DesignSystemInput placeholder="Complemento" />
                    </div>
                  </div>
                )}

                {checkoutStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Pagamento</h3>
                    
                    <DesignSystemSelect
                      options={[
                        { value: 'credit', label: 'Cartão de Crédito' },
                        { value: 'pix', label: 'PIX' },
                        { value: 'boleto', label: 'Boleto Bancário' },
                      ]}
                      placeholder="Forma de pagamento"
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                      <DesignSystemInput placeholder="Número do cartão" className="md:col-span-2" />
                      <DesignSystemInput placeholder="Nome no cartão" className="md:col-span-2" />
                      <DesignSystemInput placeholder="Validade (MM/AA)" />
                      <DesignSystemInput placeholder="CVV" />
                    </div>

                    <DesignSystemCheckbox label="Salvar dados para próximas compras" />

                    <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4 mt-6">
                      <div className="flex justify-between mb-2">
                        <span className="text-[hsl(var(--text-label))]">Total</span>
                        <span className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">R$ 45.500</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <StepperNavigation
                currentStep={checkoutStep}
                totalSteps={checkoutSteps.length}
                onNext={() => setCheckoutStep(checkoutStep + 1)}
                onPrevious={() => setCheckoutStep(checkoutStep - 1)}
                onComplete={() => toast.success('Compra realizada com sucesso!')}
                completeLabel="Confirmar Compra"
              />
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Diretrizes de E-commerce">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Product Cards
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Badge de desconto ou "Novo" no topo</li>
              <li>• Rating com estrelas + reviews</li>
              <li>• Preço antigo tachado (line-through)</li>
              <li>• Hover effect no Card</li>
              <li>• Botão primário + botão de favoritar</li>
              <li>• Aspect-square para imagens</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Checkout
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Stepper para mostrar progresso</li>
              <li>• Resumo sempre visível</li>
              <li>• Validação em tempo real</li>
              <li>• Frete destacado (grátis em verde)</li>
              <li>• Total em destaque (text-2xl font-semibold)</li>
              <li>• Botão CTA grande e claro</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}



