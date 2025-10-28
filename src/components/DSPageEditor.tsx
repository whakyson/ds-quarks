/**
 * 🎨 DS PAGE EDITOR
 * 
 * Editor inline com IA para editar páginas do Design System
 * Permite editar qualquer elemento, salvar alterações e manter histórico
 * 
 * Features:
 * - Click to edit qualquer elemento
 * - Chat IA contextual
 * - Preview em tempo real
 * - Salvar/Revert changes
 * - Histórico de versões
 */

import { useState, useRef, useEffect } from 'react';
import { 
  Edit3, Save, X, MessageSquare, History, Undo, Redo, 
  Download, Upload, Eye, EyeOff, Settings, Sparkles 
} from 'lucide-react';

interface EditableElement {
  id: string;
  type: 'text' | 'color' | 'spacing' | 'radius' | 'shadow' | 'code';
  path: string; // Ex: 'typography.fontSize.lg'
  value: any;
  original: any;
  metadata?: {
    component?: string;
    page?: string;
    timestamp?: number;
  };
}

interface ChangeHistory {
  id: string;
  timestamp: number;
  changes: EditableElement[];
  description: string;
  author: 'user' | 'ai';
}

export function DSPageEditor() {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedElement, setSelectedElement] = useState<EditableElement | null>(null);
  const [changes, setChanges] = useState<EditableElement[]>([]);
  const [history, setHistory] = useState<ChangeHistory[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'ai', content: string}>>([]);

  // Ativar/desativar modo de edição
  const toggleEditMode = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      // Ao desativar, limpar seleção
      setSelectedElement(null);
    }
  };

  // Selecionar elemento para editar
  const selectElement = (element: EditableElement) => {
    setSelectedElement(element);
    setShowChat(true);
  };

  // Aplicar mudança
  const applyChange = (newValue: any) => {
    if (!selectedElement) return;

    const updatedElement: EditableElement = {
      ...selectedElement,
      value: newValue,
      metadata: {
        ...selectedElement.metadata,
        timestamp: Date.now(),
      },
    };

    setChanges(prev => {
      const existing = prev.findIndex(c => c.id === updatedElement.id);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = updatedElement;
        return updated;
      }
      return [...prev, updatedElement];
    });

    setSelectedElement(updatedElement);
  };

  // Salvar todas as mudanças
  const saveChanges = () => {
    if (changes.length === 0) return;

    const newHistoryEntry: ChangeHistory = {
      id: `history-${Date.now()}`,
      timestamp: Date.now(),
      changes: [...changes],
      description: `${changes.length} alterações salvas`,
      author: 'user',
    };

    setHistory(prev => [newHistoryEntry, ...prev]);
    
    // Exportar para arquivo
    const data = {
      timestamp: new Date().toISOString(),
      changes: changes,
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ds-changes-${Date.now()}.json`;
    a.click();

    // Limpar changes (já estão no histórico)
    setChanges([]);
    setSelectedElement(null);
  };

  // Reverter mudanças
  const revertChanges = () => {
    setChanges([]);
    setSelectedElement(null);
  };

  // Chat com IA
  const sendMessage = async (message: string) => {
    setChatMessages(prev => [...prev, { role: 'user', content: message }]);

    // Simular resposta da IA
    // TODO: Integrar com API de IA real (OpenAI, Anthropic, etc)
    const aiResponse = await simulateAIResponse(message, selectedElement);
    
    setChatMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);

    // Se IA sugerir mudança, aplicar
    if (aiResponse.includes('APPLY_CHANGE:')) {
      const newValue = extractValueFromAIResponse(aiResponse);
      applyChange(newValue);
    }
  };

  return (
    <>
      {/* Floating Toolbar */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        {/* Edit Mode Toggle */}
        <button
          onClick={toggleEditMode}
          className={`
            w-14 h-14 rounded-full shadow-lg flex items-center justify-center
            transition-all duration-200
            ${isEditing 
              ? 'bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))]' 
              : 'bg-white text-gray-900 border border-gray-200'
            }
            hover:scale-110
          `}
          title={isEditing ? 'Desativar edição' : 'Ativar edição'}
        >
          {isEditing ? <Eye className="w-6 h-6" /> : <Edit3 className="w-6 h-6" />}
        </button>

        {/* Chat IA */}
        {isEditing && (
          <button
            onClick={() => setShowChat(!showChat)}
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center
                     hover:bg-gray-50 transition-all duration-200 hover:scale-110
                     border border-gray-200"
            title="Chat com IA"
          >
            <MessageSquare className="w-6 h-6 text-gray-900" />
            {showChat && <span className="absolute -top-1 -right-1 w-3 h-3 bg-[hsl(var(--quarks-orange-600))] rounded-full" />}
          </button>
        )}

        {/* Histórico */}
        {isEditing && (
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center
                     hover:bg-gray-50 transition-all duration-200 hover:scale-110
                     border border-gray-200"
            title="Histórico de mudanças"
          >
            <History className="w-6 h-6 text-gray-900" />
            {history.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] 
                             text-xs rounded-full flex items-center justify-center">
                {history.length}
              </span>
            )}
          </button>
        )}

        {/* Salvar/Cancelar */}
        {changes.length > 0 && (
          <div className="flex gap-2 bg-white rounded-full shadow-lg p-2 border border-gray-200">
            <button
              onClick={saveChanges}
              className="px-4 py-2 bg-[hsl(var(--quarks-orange-600))] text-[hsl(var(--text-on-primary))] rounded-full hover:bg-[hsl(var(--quarks-orange-700))]
                       transition-all duration-200 flex items-center gap-2"
              title="Salvar mudanças"
            >
              <Save className="w-4 h-4" />
              Salvar ({changes.length})
            </button>
            <button
              onClick={revertChanges}
              className="px-4 py-2 bg-[hsl(var(--quarks-error-500))] text-[hsl(var(--text-on-error))] rounded-full hover:bg-[hsl(var(--quarks-error-600))]
                       transition-all duration-200 flex items-center gap-2"
              title="Cancelar mudanças"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Chat Panel */}
      {showChat && isEditing && (
        <ChatPanel
          messages={chatMessages}
          selectedElement={selectedElement}
          onSendMessage={sendMessage}
          onClose={() => setShowChat(false)}
        />
      )}

      {/* History Panel */}
      {showHistory && isEditing && (
        <HistoryPanel
          history={history}
          onRestore={(entry) => {
            setChanges(entry.changes);
            setShowHistory(false);
          }}
          onClose={() => setShowHistory(false)}
        />
      )}

      {/* Editing Overlay (quando elemento selecionado) */}
      {isEditing && selectedElement && (
        <EditingOverlay
          element={selectedElement}
          onChange={applyChange}
          onClose={() => setSelectedElement(null)}
        />
      )}
    </>
  );
}

// ==========================================
// CHAT PANEL
// ==========================================

function ChatPanel({ 
  messages, 
  selectedElement, 
  onSendMessage, 
  onClose 
}: {
  messages: Array<{role: 'user' | 'ai', content: string}>;
  selectedElement: EditableElement | null;
  onSendMessage: (message: string) => void;
  onClose: () => void;
}) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="fixed right-6 bottom-28 w-96 h-[600px] bg-white rounded-md shadow-2xl 
                  border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[hsl(var(--action-primary))]" />
          <h3 className="font-medium">Assistente IA</h3>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Context */}
      {selectedElement && (
        <div className="p-3 bg-[hsl(var(--quarks-orange-50))] border-b border-orange-100">
          <p className="text-xs font-medium text-orange-900">Editando:</p>
          <p className="text-sm text-orange-700">{selectedElement.path}</p>
          <p className="text-xs text-orange-600 font-mono mt-1">{JSON.stringify(selectedElement.value)}</p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 text-sm mt-8">
            <Sparkles className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Pergunte qualquer coisa sobre o Design System</p>
            <div className="mt-4 space-y-2 text-left">
              <button 
                onClick={() => onSendMessage("Como mudar a cor primária?")}
                className="w-full p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-md text-left"
              >
                "Como mudar a cor primária?"
              </button>
              <button 
                onClick={() => onSendMessage("Aumentar padding do botão")}
                className="w-full p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-md text-left"
              >
                "Aumentar padding do botão"
              </button>
              <button 
                onClick={() => onSendMessage("Qual border-radius usar?")}
                className="w-full p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-md text-left"
              >
                "Qual border-radius usar?"
              </button>
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`
                  max-w-[80%] p-3 rounded-md text-sm
                  ${msg.role === 'user' 
                    ? 'bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-br-sm' 
                    : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                  }
                `}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Digite sua mensagem..."
            className="flex-1 px-4 py-2 border border-gray-200 rounded-full focus:outline-none 
                     focus:border-[hsl(var(--action-primary))] focus:ring-1 focus:ring-[hsl(var(--action-primary))]"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-4 py-2 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-full hover:bg-[#E56D00]
                     disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// HISTORY PANEL
// ==========================================

function HistoryPanel({ 
  history, 
  onRestore, 
  onClose 
}: {
  history: ChangeHistory[];
  onRestore: (entry: ChangeHistory) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed right-6 bottom-28 w-96 max-h-[600px] bg-white rounded-md shadow-2xl 
                  border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-gray-900" />
          <h3 className="font-medium">Histórico</h3>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {history.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <History className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">Nenhuma mudança salva ainda</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {history.map((entry) => (
              <div key={entry.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{entry.description}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(entry.timestamp).toLocaleString('pt-BR')}
                    </p>
                  </div>
                  <button
                    onClick={() => onRestore(entry)}
                    className="text-xs px-3 py-1 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-full
                             hover:bg-[#E56D00] transition-all"
                  >
                    Restaurar
                  </button>
                </div>
                <div className="text-xs text-gray-600">
                  {entry.changes.length} alterações
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// EDITING OVERLAY
// ==========================================

function EditingOverlay({ 
  element, 
  onChange, 
  onClose 
}: {
  element: EditableElement;
  onChange: (value: any) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState(element.value);

  const handleSave = () => {
    onChange(value);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-md p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium">Editar {element.type}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {element.path}
          </label>
          
          {element.type === 'text' && (
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none
                       focus:border-[hsl(var(--action-primary))] focus:ring-1 focus:ring-[hsl(var(--action-primary))]"
            />
          )}

          {element.type === 'color' && (
            <div className="flex gap-2">
              <input
                type="color"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-16 h-16 rounded-md cursor-pointer"
              />
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md font-mono"
                placeholder="var(--action-primary)"
              />
            </div>
          )}

          {element.type === 'code' && (
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              rows={8}
              className="w-full px-4 py-2 border border-gray-300 rounded-md font-mono text-sm
                       focus:outline-none focus:border-[hsl(var(--action-primary))] focus:ring-1 focus:ring-[hsl(var(--action-primary))]"
            />
          )}
        </div>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-full hover:bg-[#E56D00]"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// HELPERS
// ==========================================

async function simulateAIResponse(message: string, element: EditableElement | null): Promise<string> {
  // Simular delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Respostas baseadas em contexto
  if (message.includes('cor primária') || message.includes('primary color')) {
    return 'A cor primária do Design System QUARKS é var(--action-primary) (laranja). Você pode alterá-la em /config/brand.config.ts. Quer que eu mude para outra cor?';
  }

  if (message.includes('padding') && element) {
    return `O padding atual é ${element.value}. Recomendo aumentar para 16px para melhor espaçamento. APPLY_CHANGE: "16px"`;
  }

  if (message.includes('border-radius') || message.includes('arredondamento')) {
    return 'Segundo o Banco Inter e Material 3, recomendo:\n- Botões: rounded-full\n- Cards/Inputs: rounded-lg (8px)\n- Checkbox: rounded-md (6px)';
  }

  return 'Entendi sua pergunta. Como posso ajudar com o Design System?';
}

function extractValueFromAIResponse(response: string): any {
  const match = response.match(/APPLY_CHANGE:\s*"([^"]+)"/);
  return match ? match[1] : null;
}




