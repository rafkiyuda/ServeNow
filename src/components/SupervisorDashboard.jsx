import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export default function SupervisorDashboard({ metrics, darkMode }) {
  const {
    slaCurrent,
    slaBaseline,
    slaTarget,
    criticalComplaintsCount,
    criticalComplaintsBaseline,
    avgHandlingTimeMinutes,
    csatScore,
    copilotAdoptionRate,
    autoQACoverage,
    slaTrend,
    sentimentDistribution,
    agentLeaderboard
  } = metrics;

  const tooltipBg = darkMode ? '#0f172a' : '#ffffff';
  const tooltipBorder = darkMode ? '#334155' : '#e2e8f0';

  return (
    <div className="p-4 md:p-5 space-y-4 max-w-7xl mx-auto overflow-y-auto h-[calc(100vh-3.5rem)]">
      {/* Header Banner */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 glass-panel p-4 md:p-5 rounded-xl border ${
        darkMode ? 'border-indigo-500/20' : 'border-indigo-200 bg-white shadow-sm'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="p-1.5 bg-indigo-600/20 rounded-lg text-indigo-500 border border-indigo-500/30">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h1 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Supervisor Command Center & Quality Monitoring (Auto QA)
            </h1>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold">
              Live Operations
            </span>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Pusat kendali operasional supervisor: Pantau SLA, penekanan komplain kritis, skoring 100% interaksi otomatis (Auto QA), dan retensi.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs shrink-0">
          <button className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
          }`}>
            Laporan Executive (PDF)
          </button>
          <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow transition-colors">
            Live Stream Interaksi
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* SLA Card */}
        <div className={`glass-panel p-3.5 rounded-xl border space-y-1 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Pencapaian SLA</p>
          <div className="flex items-baseline justify-between">
            <h3 className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{slaCurrent}%</h3>
            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-1 py-0.2 rounded">
              Target {slaTarget}%
            </span>
          </div>
          <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Baseline <span className={`font-bold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{slaBaseline}%</span></p>
          <div className={`w-full h-1 rounded-full mt-1.5 overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(slaCurrent / slaTarget) * 100}%` }} />
          </div>
        </div>

        {/* Critical Complaints Card */}
        <div className={`glass-panel p-3.5 rounded-xl border space-y-1 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Komplain Kritis</p>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-extrabold text-rose-500">{criticalComplaintsCount} Kasus</h3>
            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-1 py-0.2 rounded">
              -72%
            </span>
          </div>
          <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Baseline <span className="text-rose-500 font-bold">{criticalComplaintsBaseline} kasus</span></p>
          <div className={`w-full h-1 rounded-full mt-1.5 overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
            <div className="bg-rose-500 h-full rounded-full" style={{ width: `${(criticalComplaintsCount / criticalComplaintsBaseline) * 100}%` }} />
          </div>
        </div>

        {/* Auto QA Coverage */}
        <div className={`glass-panel p-3.5 rounded-xl border space-y-1 ${
          darkMode ? 'border-indigo-500/30 bg-indigo-950/20' : 'border-indigo-200 bg-indigo-50/50 shadow-sm'
        }`}>
          <p className="text-[9px] text-indigo-600 font-semibold uppercase tracking-wider">Auto QA Coverage</p>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-extrabold text-cyan-600 dark:text-cyan-300">{autoQACoverage}%</h3>
            <span className="text-[9px] font-bold text-cyan-600 bg-cyan-500/10 px-1 py-0.2 rounded">
              Fase 2 AI
            </span>
          </div>
          <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>vs sampling <span className={`font-bold ${darkMode ? 'text-slate-300' : 'text-slate-800'}`}>5%</span></p>
          <div className={`w-full h-1 rounded-full mt-1.5 overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
            <div className="bg-cyan-500 h-full rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        {/* Copilot Adoption */}
        <div className={`glass-panel p-3.5 rounded-xl border space-y-1 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Adopsi Copilot</p>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-extrabold text-purple-600 dark:text-purple-300">{copilotAdoptionRate}%</h3>
            <span className="text-[9px] font-bold text-purple-600 bg-purple-500/10 px-1 py-0.2 rounded">
              Target ≥70%
            </span>
          </div>
          <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Suggested Reply aktif</p>
          <div className={`w-full h-1 rounded-full mt-1.5 overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
            <div className="bg-purple-500 h-full rounded-full" style={{ width: `${copilotAdoptionRate}%` }} />
          </div>
        </div>

        {/* Handling Time */}
        <div className={`glass-panel p-3.5 rounded-xl border space-y-1 col-span-2 sm:col-span-1 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Avg Handling Time</p>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-extrabold text-amber-500">{avgHandlingTimeMinutes} m</h3>
            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-1 py-0.2 rounded">
              Turun 25%
            </span>
          </div>
          <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>CSAT Score: <span className="text-emerald-600 font-bold">{csatScore}/5.0</span></p>
          <div className={`w-full h-1 rounded-full mt-1.5 overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '75%' }} />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main SLA & Critical Complaint Progression Chart */}
        <div className={`lg:col-span-8 glass-panel p-4 rounded-xl border space-y-3 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                <TrendingUp className="w-3.5 h-3.5 text-indigo-500" /> Progres SLA vs Penekanan Komplain Kritis
              </h3>
              <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Transformasi dari baseline ke ServeNow Copilot & Auto QA</p>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1 text-indigo-500 font-semibold"><span className="w-2 h-2 rounded-full bg-indigo-500" /> SLA %</span>
              <span className="flex items-center gap-1 text-rose-500 font-semibold"><span className="w-2 h-2 rounded-full bg-rose-500" /> Komplain</span>
            </div>
          </div>

          <div className="h-52 w-full pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={slaTrend}>
                <defs>
                  <linearGradient id="slaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="complaintGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="month" stroke={darkMode ? '#64748b' : '#94a3b8'} tick={{ fontSize: 9 }} />
                <YAxis stroke={darkMode ? '#64748b' : '#94a3b8'} tick={{ fontSize: 9 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '8px', fontSize: '10px', color: darkMode ? '#f8fafc' : '#0f172a' }}
                />
                <Area type="monotone" dataKey="sla" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#slaGradient)" name="SLA %" />
                <Area type="monotone" dataKey="complaints" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#complaintGradient)" name="Kasus Komplain Kritis" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment Distribution & Risk Heatmap */}
        <div className={`lg:col-span-4 glass-panel p-4 rounded-xl border space-y-3 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            <Activity className="w-3.5 h-3.5 text-cyan-500" /> Distribusi Sentimen Interaksi
          </h3>

          <div className="h-36 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={55}
                  paddingAngle={4}
                  dataKey="percentage"
                >
                  {sentimentDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '6px', fontSize: '10px', color: darkMode ? '#f8fafc' : '#0f172a' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-[11px]">
            {sentimentDistribution.map((item, idx) => (
              <div key={idx} className={`flex items-center justify-between p-1.5 rounded border ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`flex items-center gap-1.5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className={`font-bold font-mono ${darkMode ? 'text-white' : 'text-slate-900'}`}>{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Auto QA Agent Leaderboard */}
      <div className={`glass-panel p-4 rounded-xl space-y-3 border ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
        <div className="flex items-center justify-between">
          <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            <Award className="w-3.5 h-3.5 text-amber-500" /> Auto QA Agent Performance Matrix (100% Automated Scoring)
          </h3>
          <span className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Evaluasi Otomatis Real-time</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={`uppercase text-[9px] ${darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>
              <tr>
                <th className="p-2.5">Nama Agent</th>
                <th className="p-2.5">Tiket</th>
                <th className="p-2.5">CSAT</th>
                <th className="p-2.5">Adopsi Copilot</th>
                <th className="p-2.5">Skor Auto QA (100%)</th>
                <th className="p-2.5">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-slate-800' : 'divide-slate-200'}`}>
              {agentLeaderboard.map((agent, idx) => (
                <tr key={idx} className={darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                  <td className={`p-2.5 font-semibold flex items-center gap-2 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                      darkMode ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                    }`}>
                      {idx + 1}
                    </span>
                    {agent.name}
                  </td>
                  <td className="p-2.5 font-mono">{agent.tickets}</td>
                  <td className="p-2.5 font-bold text-emerald-600 font-mono">{agent.csat} / 5.0</td>
                  <td className="p-2.5 text-purple-600 dark:text-purple-300 font-semibold">{agent.copilotUsage}</td>
                  <td className="p-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-cyan-600 dark:text-cyan-300">{agent.qaScore}%</span>
                      <div className={`w-16 h-1 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                        <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${agent.qaScore}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[9px] font-semibold">
                      Excellent
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
