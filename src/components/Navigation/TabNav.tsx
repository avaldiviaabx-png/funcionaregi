import { LayoutDashboard, Receipt, PiggyBank, Target, BarChart3 } from 'lucide-react';

interface TabNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  accentColor?: string;
}

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transacciones', icon: Receipt },
  { id: 'budgets', label: 'Presupuestos', icon: PiggyBank },
  { id: 'goals', label: 'Metas', icon: Target },
  { id: 'analysis', label: 'Análisis', icon: BarChart3 }
];

export const TabNav = ({ activeTab, onTabChange, accentColor = '#10b981' }: TabNavProps) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 py-4 md:flex md:gap-1 md:py-0 md:overflow-x-auto scrollbar-hide">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex flex-col md:flex-row items-center justify-center gap-2
                  p-4 md:px-6 md:py-4
                  rounded-xl md:rounded-none
                  font-medium transition-all
                  whitespace-nowrap
                  min-h-[100px] md:min-h-0
                  ${
                    isActive
                      ? 'text-white md:bg-transparent'
                      : 'text-slate-400 bg-slate-700/30 border-2 border-slate-600/30 md:border-0 hover:text-slate-300 hover:bg-slate-700/50 hover:border-slate-500/50 md:hover:bg-slate-700/30'
                  }
                `}
                style={
                  isActive
                    ? {
                        background: `linear-gradient(to bottom right, ${accentColor}20, ${accentColor}10)`,
                        borderColor: `${accentColor}80`,
                        borderWidth: '2px',
                        boxShadow: `0 10px 40px ${accentColor}10`,
                        ...(window.innerWidth >= 768 && {
                          background: 'transparent',
                          borderWidth: '0 0 2px 0',
                          borderColor: accentColor,
                          boxShadow: 'none'
                        })
                      }
                    : {}
                }
              >
                <Icon className="w-8 h-8 md:w-5 md:h-5" />
                <span className="text-sm md:text-base">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
