import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemFileUpload } from '../components/DesignSystemFileUpload';
import { toast } from '../components/DesignSystemToast';

export function FileUploadPage() {
  return (
    <DocumentationBlock
      title="File Upload"
      technicalName="File Upload"
      category="Components"
      description="Upload de arquivos com drag & drop. FileUpload QUARKS suporta múltiplos arquivos, preview de imagens e validação."
    >
      <Section title="Dropzone (Padrão)">
        <ExampleBlock>
          <DesignSystemFileUpload
            onFilesSelected={(files) => {
              toast.success(`${files.length} arquivo(s) selecionado(s)`);
            }}
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`import { DesignSystemFileUpload } from './components/DesignSystemFileUpload';

<DesignSystemFileUpload
  onFilesSelected={(files) => {
    console.log('Arquivos:', files);
  }}
/>`}
        />
      </Section>

      <Section title="Variant: Button">
        <ExampleBlock>
          <DesignSystemFileUpload
            variant="button"
            onFilesSelected={(files) => {
              toast.success(`${files.length} arquivo(s) selecionado(s)`);
            }}
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemFileUpload variant="button" />`}
        />
      </Section>

      <Section title="Variant: Compact">
        <ExampleBlock>
          <DesignSystemFileUpload
            variant="compact"
            onFilesSelected={(files) => {
              toast.success(`${files.length} arquivo(s)`);
            }}
          />
        </ExampleBlock>
      </Section>

      <Section title="Múltiplos Arquivos">
        <ExampleBlock>
          <DesignSystemFileUpload
            multiple
            maxFiles={5}
            onFilesSelected={(files) => {
              toast.success(`${files.length} arquivos selecionados`);
            }}
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemFileUpload
  multiple
  maxFiles={5}
/>`}
        />
      </Section>

      <Section title="Apenas Imagens">
        <ExampleBlock>
          <DesignSystemFileUpload
            accept="image/*"
            showPreview
            onFilesSelected={(files) => {
              toast.success('Imagem selecionada');
            }}
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemFileUpload
  accept="image/*"
  showPreview
/>`}
        />
      </Section>

      <Section title="PDFs e Documentos">
        <ExampleBlock>
          <DesignSystemFileUpload
            accept=".pdf,.doc,.docx"
            maxSize={5}
            onFilesSelected={(files) => {
              toast.success('Documento selecionado');
            }}
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemFileUpload
  accept=".pdf,.doc,.docx"
  maxSize={5}
/>`}
        />
      </Section>

      <Section title="Com Validação">
        <ExampleBlock>
          <DesignSystemFileUpload
            accept="image/jpeg,image/png"
            maxSize={2}
            multiple
            maxFiles={3}
            onFilesSelected={(files) => {
              toast.success(`${files.length} arquivo(s) válido(s)`);
            }}
          />
        </ExampleBlock>

        <div className="mt-4">
          <ul className="text-sm text-[hsl(var(--text-label))] space-y-1">
            <li>• Aceita apenas JPEG e PNG</li>
            <li>• Tamanho máximo: 2MB por arquivo</li>
            <li>• Máximo de 3 arquivos</li>
            <li>• Exibe preview de imagens</li>
          </ul>
        </div>
      </Section>

      <Section title="Diretrizes">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">✅</span>
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Especifique tipos aceitos (accept)</li>
              <li>• Defina limite de tamanho (maxSize)</li>
              <li>• Mostre preview para imagens</li>
              <li>• Valide arquivos no backend também</li>
              <li>• Forneça feedback de erro claro</li>
              <li>• Use drag & drop para melhor UX</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">❌</span>
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não permita arquivos ilimitados</li>
              <li>• Não aceite qualquer tipo sem validar</li>
              <li>• Não omita feedback de progresso</li>
              <li>• Não confie apenas em validação client</li>
              <li>• Não force usuário a arrastar</li>
              <li>• Não esqueça casos de erro</li>
            </ul>
          </div>
        </div>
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
                <td className="px-6 py-4">dropzone | button | compact</td>
                <td className="px-6 py-4">dropzone</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>accept</code></td>
                <td className="px-6 py-4">string</td>
                <td className="px-6 py-4">*</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>multiple</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>maxSize</code></td>
                <td className="px-6 py-4">number (MB)</td>
                <td className="px-6 py-4">10</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>maxFiles</code></td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">5</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>showPreview</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">true</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>onFilesSelected</code></td>
                <td className="px-6 py-4">function</td>
                <td className="px-6 py-4">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
