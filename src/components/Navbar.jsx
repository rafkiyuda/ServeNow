import React from 'react';
import { Zap, ShieldCheck, Activity, Bell, User, Sparkles, AlertCircle, Sun, Moon } from 'lucide-react';

export default function Navbar({ activeModule, activeTicketsCount, darkMode, setDarkMode }) {
  return (
    <header className={`h-14 backdrop-blur-md border-b px-4 md:px-6 flex items-center justify-between sticky top-0 z-50 shrink-0 transition-colors duration-200 ${
      darkMode ? 'bg-[#0f172a]/95 border-slate-800/80 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-800 shadow-sm'
    }`}>
      {/* Brand & Tagline */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/20 border border-indigo-400/30">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className={`font-extrabold text-base tracking-tight font-['Plus_Jakarta_Sans'] ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                ServeNow<span className="text-indigo-500 font-normal">.ai</span>
              </span>
              <span className="text-[9px] font-semibold tracking-wider px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 uppercase">
                Enterprise CX
              </span>
            </div>
          </div>
        </div>

        <div className={`h-4 w-px mx-1 hidden md:block ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

        {/* Live Copilot Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-md gradient-bg-copilot text-[11px]">
          <Sparkles className="w-3 h-3 text-purple-500 animate-spin" style={{ animationDuration: '6s' }} />
          <span className={`font-semibold ${darkMode ? 'text-purple-200' : 'text-purple-900'}`}>ServeNow Copilot AI Active</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* System Status Metrics */}
      <div className="flex items-center gap-4">
        <div className="hidden xl:flex items-center gap-5 text-xs">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-500" />
            <div>
              <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>SLA Performance</p>
              <p className={`font-bold text-xs ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>94.2% <span className={`text-[9px] font-normal ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>(Target 96%)</span></p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
            <div>
              <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Critical Complaints</p>
              <p className="font-bold text-rose-500 text-xs">12 Cases <span className="text-[9px] text-emerald-500 font-normal">(-72%)</span></p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
            <div>
              <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Compliance</p>
              <p className={`font-bold text-xs ${darkMode ? 'text-cyan-200' : 'text-cyan-700'}`}>ISO 27001 / OJK Ready</p>
            </div>
          </div>
        </div>

        <div className={`h-5 w-px hidden xl:block ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

        {/* Theme Toggle & Notifications & Profile */}
        <div className="flex items-center gap-2">
          {/* Light / Dark Mode Switcher Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 text-xs font-semibold ${
              darkMode 
                ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700' 
                : 'bg-slate-100 hover:bg-slate-200 text-indigo-600 border-slate-300'
            }`}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
            <span className="hidden sm:inline text-[10px]">{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          <button className={`relative p-1.5 rounded-lg transition-colors border ${
            darkMode ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
          }`}>
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center">
              {activeTicketsCount}
            </span>
          </button>

          <div className={`flex items-center gap-2 pl-2 border-l ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="w-7 h-7 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 p-0.5">
              <div className={`w-full h-full rounded-full flex items-center justify-center ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                <User className="w-3.5 h-3.5 text-indigo-500" />
              </div>
            </div>
            <div className="hidden sm:block text-left">
              <p className={`text-xs font-semibold leading-tight ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>Sarah Wijaya</p>
              <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Senior Agent (BFSI)</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
