import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { 
  DesignSystemSkeleton, 
  SkeletonText, 
  SkeletonAvatar, 
  SkeletonCard,
  SkeletonTable,
  SkeletonButton,
  SkeletonImage,
  SkeletonWrapper 
} from '../components/DesignSystemSkeleton';
import { DesignSystemButton } from '../components/DesignSystemButton';

export function SkeletonPage() {
  const [loading, setLoading] = useState(true);

  return (
    <DocumentationBlock
      title="Skeleton"
      technicalName="Skeleton / Loading"
      category="Components"
      description="Loading states para conteúdo em carregamento. Skeletons QUARKS suportam pulse/wave animation e múltiplas variantes."
    >
      <Section title="Variantes">
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Text</h4>
            <ExampleBlock>
              <DesignSystemSkeleton variant="text" width="100%" />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Circular</h4>
            <ExampleBlock>
              <DesignSystemSkeleton variant="circular" width={48} />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Rectangular</h4>
            <ExampleBlock>
              <DesignSystemSkeleton variant="rectangular" width={200} height={100} />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Rounded</h4>
            <ExampleBlock>
              <DesignSystemSkeleton variant="rounded" width={200} height={100} />
            </ExampleBlock>
          </div>
        </div>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemSkeleton variant="text" />
<DesignSystemSkeleton variant="circular" width={48} />
<DesignSystemSkeleton variant="rectangular" width={200} height={100} />
<DesignSystemSkeleton variant="rounded" width={200} height={100} />`}
        />
      </Section>

      <Section title="Presets">
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">SkeletonText</h4>
            <ExampleBlock>
              <SkeletonText lines={3} />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">SkeletonAvatar</h4>
            <ExampleBlock>
              <SkeletonAvatar size={48} />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">SkeletonCard</h4>
            <ExampleBlock>
              <SkeletonCard />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">SkeletonTable</h4>
            <ExampleBlock>
              <SkeletonTable rows={3} columns={3} />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">SkeletonImage</h4>
            <ExampleBlock>
              <SkeletonImage width={300} height={200} />
            </ExampleBlock>
          </div>
        </div>

        <CodeSnippet
          language="tsx"
          code={`import { 
  SkeletonText, 
  SkeletonAvatar, 
  SkeletonCard,
  SkeletonTable,
  SkeletonImage 
} from './components/DesignSystemSkeleton';

<SkeletonText lines={3} />
<SkeletonAvatar size={48} />
<SkeletonCard />
<SkeletonTable rows={5} columns={4} />
<SkeletonImage width={300} height={200} />`}
        />
      </Section>

      <Section title="SkeletonWrapper">
        <ExampleBlock>
          <div className="space-y-4">
            <DesignSystemButton onClick={() => setLoading(!loading)}>
              {loading ? 'Mostrar Conteúdo' : 'Mostrar Skeleton'}
            </DesignSystemButton>

            <SkeletonWrapper
              loading={loading}
              skeleton={<SkeletonCard />}
            >
              <div className="p-6 bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] flex items-center justify-center font-semibold">
                    JS
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[hsl(var(--text-emphasis))] font-semibold mb-1">João Silva</h4>
                    <p className="text-[hsl(var(--text-label))] text-sm">Engenheiro de Energia Solar</p>
                  </div>
                </div>
                <p className="mt-4 text-[hsl(var(--text-label))] text-sm">
                  Especialista em sistemas fotovoltaicos com 10 anos de experiência em projetos residenciais e comerciais.
                </p>
              </div>
            </SkeletonWrapper>
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`import { SkeletonWrapper, SkeletonCard } from './components/DesignSystemSkeleton';

<SkeletonWrapper
  loading={isLoading}
  skeleton={<SkeletonCard />}
>
  {/* Conteúdo real */}
</SkeletonWrapper>`}
        />
      </Section>

      <Section title="API / Props">
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[hsl(var(--background-primary))]">
              <tr>
                <th className="px-6 py-4 text-left font-medium">Prop</th>
                <th className="px-6 py-4 text-left font-medium">Tipo</th>
                <th className="px-6 py-4 text-left font-medium">Padrão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border-default))]">
              <tr>
                <td className="px-6 py-4"><code>variant</code></td>
                <td className="px-6 py-4">text | circular | rectangular | rounded</td>
                <td className="px-6 py-4">rectangular</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>width</code></td>
                <td className="px-6 py-4">string | number</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>height</code></td>
                <td className="px-6 py-4">string | number</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>animation</code></td>
                <td className="px-6 py-4">pulse | wave | none</td>
                <td className="px-6 py-4">pulse</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}


