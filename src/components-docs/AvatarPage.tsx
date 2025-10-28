import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemAvatar, AvatarGroup } from '../components/DesignSystemAvatar';

export function AvatarPage() {
  return (
    <DocumentationBlock
      title="Avatar"
      technicalName="Avatar"
      category="Components"
      description="Imagens de perfil com fallback automático. Avatars QUARKS suportam rounded-full/square, múltiplos tamanhos e indicador de status."
    >
      {/* Anatomia */}
      <Section title="Anatomia" description="Estrutura do Avatar QUARKS.">
        <ExampleBlock>
          <div className="flex items-center gap-6">
            <DesignSystemAvatar src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100" alt="User" />
            <DesignSystemAvatar fallback="João Silva" />
            <DesignSystemAvatar />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
            <li>• <strong>Shapes:</strong> circle (padrão), square (rounded-lg)</li>
            <li>• <strong>Fallback:</strong> Iniciais (var(--action-primary)) ou ícone User</li>
            <li>• <strong>Border:</strong> 2px branco para destaque</li>
            <li>• <strong>Status:</strong> Badge com 4 cores</li>
          </ul>
        </div>
      </Section>

      {/* Tamanhos */}
      <Section title="Tamanhos" description="6 tamanhos: xs, sm, md, lg, xl, 2xl.">
        <ExampleBlock>
          <div className="flex items-end gap-4">
            <DesignSystemAvatar size="xs" fallback="XS" />
            <DesignSystemAvatar size="sm" fallback="SM" />
            <DesignSystemAvatar size="md" fallback="MD" />
            <DesignSystemAvatar size="lg" fallback="LG" />
            <DesignSystemAvatar size="xl" fallback="XL" />
            <DesignSystemAvatar size="2xl" fallback="2X" />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemAvatar size="xs" />   // 24px
<DesignSystemAvatar size="sm" />   // 32px
<DesignSystemAvatar size="md" />   // 40px (padrão)
<DesignSystemAvatar size="lg" />   // 48px
<DesignSystemAvatar size="xl" />   // 64px
<DesignSystemAvatar size="2xl" />  // 80px`}
        />
      </Section>

      {/* Shapes */}
      <Section title="Formas" description="Circle ou Square.">
        <ExampleBlock>
          <div className="flex items-center gap-6">
            <DesignSystemAvatar shape="circle" fallback="AB" size="lg" />
            <DesignSystemAvatar shape="square" fallback="CD" size="lg" />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemAvatar shape="circle" /> // Padrão
<DesignSystemAvatar shape="square" /> // rounded-lg`}
        />
      </Section>

      {/* Com Status */}
      <Section title="Indicador de Status" description="4 status: online, offline, away, busy.">
        <ExampleBlock>
          <div className="flex items-center gap-6">
            <DesignSystemAvatar fallback="ON" showStatus status="online" size="lg" />
            <DesignSystemAvatar fallback="OF" showStatus status="offline" size="lg" />
            <DesignSystemAvatar fallback="AW" showStatus status="away" size="lg" />
            <DesignSystemAvatar fallback="BS" showStatus status="busy" size="lg" />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemAvatar showStatus status="online" />  // Verde
<DesignSystemAvatar showStatus status="offline" /> // Cinza
<DesignSystemAvatar showStatus status="away" />    // Amarelo
<DesignSystemAvatar showStatus status="busy" />    // Vermelho`}
        />
      </Section>

      {/* Avatar Group */}
      <Section title="Avatar Group" description="Empilhamento de múltiplos avatars.">
        <ExampleBlock>
          <AvatarGroup max={3}>
            <DesignSystemAvatar fallback="João Silva" />
            <DesignSystemAvatar fallback="Maria Santos" />
            <DesignSystemAvatar fallback="Pedro Costa" />
            <DesignSystemAvatar fallback="Ana Souza" />
            <DesignSystemAvatar fallback="Carlos Lima" />
          </AvatarGroup>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`import { AvatarGroup } from './components/DesignSystemAvatar';

<AvatarGroup max={3}>
  <DesignSystemAvatar fallback="João" />
  <DesignSystemAvatar fallback="Maria" />
  <DesignSystemAvatar fallback="Pedro" />
  <DesignSystemAvatar fallback="Ana" />
  {/* Mostra +2 */}
</AvatarGroup>`}
        />
      </Section>

      {/* Exemplo Completo */}
      <Section title="Exemplo: Lista de Usuários">
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-4">Equipe QUARKS</h3>
            <div className="space-y-4">
              {[
                { name: "João Silva", role: "Engenheiro", status: "online" as const },
                { name: "Maria Santos", role: "Gerente", status: "busy" as const },
                { name: "Pedro Costa", role: "Técnico", status: "away" as const },
              ].map((user) => (
                <div key={user.name} className="flex items-center gap-3">
                  <DesignSystemAvatar fallback={user.name} showStatus status={user.status} />
                  <div>
                    <div className="text-[hsl(var(--text-emphasis))] text-sm font-medium">{user.name}</div>
                    <div className="text-[hsl(var(--text-muted))] text-xs">{user.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* API */}
      <Section title="API / Props">
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[hsl(var(--background-primary))]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium">Prop</th>
                <th className="px-6 py-4 text-left text-sm font-medium">Tipo</th>
                <th className="px-6 py-4 text-left text-sm font-medium">Padrão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border-default))]">
              <tr>
                <td className="px-6 py-4"><code>src</code></td>
                <td className="px-6 py-4 text-sm">string</td>
                <td className="px-6 py-4 text-sm">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>fallback</code></td>
                <td className="px-6 py-4 text-sm">string</td>
                <td className="px-6 py-4 text-sm">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>size</code></td>
                <td className="px-6 py-4 text-sm">xs | sm | md | lg | xl | 2xl</td>
                <td className="px-6 py-4 text-sm">md</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>shape</code></td>
                <td className="px-6 py-4 text-sm">circle | square</td>
                <td className="px-6 py-4 text-sm">circle</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>status</code></td>
                <td className="px-6 py-4 text-sm">online | offline | away | busy</td>
                <td className="px-6 py-4 text-sm">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>showStatus</code></td>
                <td className="px-6 py-4 text-sm">boolean</td>
                <td className="px-6 py-4 text-sm">false</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
