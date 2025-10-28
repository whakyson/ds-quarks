import { ReactNode, useState } from "react";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

interface DesignSystemTabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  variant?: "underline" | "pills";
  fullWidth?: boolean;
}

export function DesignSystemTabs({
  tabs,
  defaultTab,
  onChange,
  variant = "underline",
  fullWidth = false,
}: DesignSystemTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabChange = (tabId: string) => {
    const tab = tabs.find(t => t.id === tabId);
    if (tab?.disabled) return;
    
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const activeContent = tabs.find(tab => tab.id === activeTab)?.content;

  if (variant === "pills") {
    return (
      <div>
        {/* Pills Navigation */}
        <div className={`flex gap-2 p-1 bg-[hsl(var(--background-secondary))] rounded-md ${fullWidth ? 'w-full' : 'inline-flex'}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              disabled={tab.disabled}
              className={`
                ${fullWidth ? 'flex-1' : ''}
                px-4 py-2 rounded-md
                transition-all duration-200
                flex items-center justify-center gap-2
                ${activeTab === tab.id
                  ? 'bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] shadow-sm'
                  : 'text-[hsl(var(--text-label))] hover:text-[hsl(var(--text-emphasis))] hover:bg-[hsl(var(--background-primary))]'
                }
                ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
              style={{ fontSize: '14px', fontWeight: 500 }}
            >
              {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="mt-6">
          {activeContent}
        </div>
      </div>
    );
  }

  // Underline variant (default)
  return (
    <div>
      {/* Underline Navigation */}
      <div className={`border-b border-[hsl(var(--border-default))] ${fullWidth ? 'w-full' : ''}`}>
        <div className={`flex gap-8 ${fullWidth ? 'justify-around' : ''}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              disabled={tab.disabled}
              className={`
                relative pb-3 px-1
                transition-colors duration-200
                flex items-center gap-2
                ${activeTab === tab.id
                  ? 'text-[hsl(var(--action-primary))]'
                  : 'text-[hsl(var(--text-label))] hover:text-[hsl(var(--text-emphasis))]'
                }
                ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
              style={{ fontSize: '14px', fontWeight: 500 }}
            >
              {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
              {tab.label}
              
              {/* Active indicator */}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[hsl(var(--action-primary))] rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mt-6">
        {activeContent}
      </div>
    </div>
  );
}


