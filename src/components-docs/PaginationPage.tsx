import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemPagination, PaginationInfo } from '../components/DesignSystemPagination';

export function PaginationPage() {
  const [page1, setPage1] = useState(1);
  const [page2, setPage2] = useState(5);
  const [page3, setPage3] = useState(1);

  return (
    <DocumentationBlock
      title="Pagination"
      technicalName="Pagination"
      category="Components"
      description="Navegação de páginas para dados tabulares. Pagination QUARKS usa rounded-lg, suporta ellipsis e navegação first/last."
    >
      <Section title="Anatomia">
        <ExampleBlock>
          <DesignSystemPagination
            currentPage={page1}
            totalPages={10}
            onPageChange={setPage1}
          />
        </ExampleBlock>

        <ul className="mt-6 space-y-2 text-sm text-[hsl(var(--text-label))]">
          <li>• <strong>Botões:</strong> rounded-lg com hover bg-secondary</li>
          <li>• <strong>Página ativa:</strong> bg-[hsl(var(--action-primary))] com sombra</li>
          <li>• <strong>Ellipsis:</strong> MoreHorizontal quando muitas páginas</li>
          <li>• <strong>First/Last:</strong> ChevronsLeft/Right (opcional)</li>
        </ul>
      </Section>

      <Section title="Tamanhos">
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Small</h4>
            <ExampleBlock>
              <DesignSystemPagination
                currentPage={1}
                totalPages={5}
                onPageChange={() => {}}
                size="sm"
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Medium (Padrão)</h4>
            <ExampleBlock>
              <DesignSystemPagination
                currentPage={1}
                totalPages={5}
                onPageChange={() => {}}
                size="md"
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Large</h4>
            <ExampleBlock>
              <DesignSystemPagination
                currentPage={1}
                totalPages={5}
                onPageChange={() => {}}
                size="lg"
              />
            </ExampleBlock>
          </div>
        </div>
      </Section>

      <Section title="Com Muitas Páginas (Ellipsis)">
        <ExampleBlock>
          <DesignSystemPagination
            currentPage={page2}
            totalPages={20}
            onPageChange={setPage2}
          />
        </ExampleBlock>

        <div className="mt-4 text-sm text-[hsl(var(--text-label))]">
          <p>Página atual: <strong>{page2}</strong> de 20</p>
        </div>
      </Section>

      <Section title="Com PaginationInfo">
        <ExampleBlock>
          <div className="space-y-4">
            <DesignSystemPagination
              currentPage={page3}
              totalPages={8}
              onPageChange={setPage3}
            />
            <PaginationInfo
              currentPage={page3}
              totalPages={8}
              totalItems={76}
              itemsPerPage={10}
            />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`import { PaginationInfo } from './components/DesignSystemPagination';

<PaginationInfo
  currentPage={2}
  totalPages={8}
  totalItems={76}
  itemsPerPage={10}
/>
// Output: "Mostrando 11 a 20 de 76 resultados"`}
        />
      </Section>

      <Section title="Sem First/Last">
        <ExampleBlock>
          <DesignSystemPagination
            currentPage={3}
            totalPages={10}
            onPageChange={() => {}}
            showFirstLast={false}
          />
        </ExampleBlock>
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
                <td className="px-6 py-4"><code>currentPage</code></td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>totalPages</code></td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>onPageChange</code></td>
                <td className="px-6 py-4">function</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>size</code></td>
                <td className="px-6 py-4">sm | md | lg</td>
                <td className="px-6 py-4">md</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>showFirstLast</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">true</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>siblingCount</code></td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

