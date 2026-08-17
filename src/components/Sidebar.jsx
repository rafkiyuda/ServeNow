import React from 'react';
import { 
  MessageSquare, 
  GitMerge, 
  BarChart3, 
  Users, 
  ShieldAlert, 
  Bot, 
  TrendingUp, 
  Layers
} from 'lucide-react';

export default function Sidebar({ activeModule, setActiveModule, darkMode }) {
  const menuItems = [
    {
      id: 'agent-workspace',
      label: 'Agent Copilot Workspace',
      icon: MessageSquare,
      badge: 'Hero',
      description: 'Omnichannel Inbox & Agent Assist'
    },
    {
      id: 'smart-routing',
      label: 'Smart Triage & Routing',
      icon: GitMerge,
      description: 'Auto Ticket Classification'
    },
    {
      id: 'supervisor-qa',
      label: 'Supervisor & Auto QA',
      icon: BarChart3,
      badge: '100% QA',
      description: 'SLA Monitor & Quality Scoring'
    },
    {
      id: 'customer-cdp',
      label: 'ServeNow Insights (CDP)',
      icon: Users,
      description: '360 Customer View & Sentiment'
    },
    {
      id: 'vertical-compliance',
      label: 'Vertical & Compliance',
      icon: ShieldAlert,
      badge: 'BFSI/Gov',
      description: 'Data Residency & ISO 27001'
    },
    {
      id: 'self-service',
      label: 'Self-Service & Bot',
      icon: Bot,
      description: 'Autonomous AI & Containment'
    },
    {
      id: 'financial-roi',
      label: 'Financial Case & Roadmap',
      icon: TrendingUp,
      badge: 'NPV Rp2.8B',
      description: 'Transformation ROI & Roadmap'
    }
  ];

  return (
    <aside className={`w-56 border-r flex flex-col justify-between shrink-0 select-none transition-colors duration-200 ${
      darkMode ? 'bg-[#0b0f19] border-slate-800/80 text-slate-100' : 'bg-slate-100/90 border-slate-200 text-slate-800'
    }`}>
      <div className="p-3 space-y-4 overflow-y-auto">
        <div>
          <p className={`px-2 text-[9px] font-bold uppercase tracking-wider mb-1.5 ${
            darkMode ? 'text-slate-500' : 'text-slate-500'
          }`}>
            Navigation Architecture
          </p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg transition-all duration-150 flex items-center justify-between group ${
                    isActive
                      ? darkMode
                        ? 'bg-indigo-600/20 text-white border border-indigo-500/40 shadow-sm'
                        : 'bg-indigo-600 text-white border border-indigo-600 shadow-sm'
                      : darkMode
                        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/80 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`p-1.5 rounded-md transition-colors ${
                      isActive 
                        ? 'bg-indigo-500 text-white' 
                        : darkMode 
                          ? 'bg-slate-800/80 text-slate-400 group-hover:text-slate-200' 
                          : 'bg-slate-200 text-slate-600 group-hover:text-slate-900'
                    }`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-medium truncate leading-tight">{item.label}</p>
                      <p className={`text-[9px] truncate ${isActive && !darkMode ? 'text-indigo-100' : 'text-slate-500'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.badge && (
                    <span className={`text-[8px] font-bold px-1 py-0.2 rounded shrink-0 ${
                      isActive 
                        ? 'bg-white text-indigo-700' 
                        : darkMode
                          ? 'bg-slate-800 text-indigo-400 border border-indigo-500/20'
                          : 'bg-slate-200 text-indigo-600 border border-indigo-200'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 5-Layer Portfolio Summary Box */}
        <div className={`p-3 rounded-lg border space-y-1.5 ${
          darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-bold flex items-center gap-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <Layers className="w-3 h-3 text-indigo-500" /> 5-Layer Portfolio
            </span>
            <span className="text-[8px] font-bold text-emerald-600 bg-emerald-500/10 px-1 rounded border border-emerald-500/20">
              Restructured
            </span>
          </div>
          <div className={`space-y-0.5 text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <div className="flex justify-between"><span>• Core Platform</span> <span className={darkMode ? 'text-slate-300' : 'text-slate-800'}>SLA 96%</span></div>
            <div className="flex justify-between text-purple-600 font-medium"><span>• Hero Copilot</span> <span>Phase 1</span></div>
            <div className="flex justify-between"><span>• Expansion CDP</span> <span>Phase 2</span></div>
            <div className="flex justify-between"><span>• Vertical Solution</span> <span>Compliance</span></div>
            <div className="flex justify-between"><span>• Frontier Bot</span> <span>Phase 3</span></div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className={`p-3 border-t text-[10px] flex flex-col gap-0.5 ${
        darkMode ? 'border-slate-800/80 text-slate-500' : 'border-slate-200 text-slate-500'
      }`}>
        <div className="flex items-center justify-between">
          <span>ServeNow Engine</span>
          <span className="text-emerald-500 font-mono text-[9px]">v3.4-PROD</span>
        </div>
        <p className="text-[9px] text-slate-500">COMPFEST 18 BizzIT Solution</p>
      </div>
    </aside>
  );
}
