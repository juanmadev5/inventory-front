export interface TabDefinition<TTabId extends string> {
  id: TTabId;
  label: string;
}

interface TabsProps<TTabId extends string> {
  tabs: TabDefinition<TTabId>[];
  activeTabId: TTabId;
  onChange: (tabId: TTabId) => void;
}

export function Tabs<TTabId extends string>({ tabs, activeTabId, onChange }: TabsProps<TTabId>) {
  return (
    <div role="tablist" className="flex flex-wrap gap-1 border-b border-border">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm ${
              isActive
                ? 'border-primary font-medium text-primary'
                : 'border-transparent text-text-muted hover:text-text'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
