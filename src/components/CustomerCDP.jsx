import React, { useState } from 'react';
import { Users, History, Sparkles } from 'lucide-react';

export default function CustomerCDP({ darkMode }) {
  const customers = [
    {
      id: "CUST-001",
      name: "Bank Mandiri (Persero) Tbk",
      sector: "Enterprise BFSI",
      badge: "Compliance-Grade",
      ltv: "Rp 450.000.000 / Thn",
      churnRisk: "84%",
      churnLevel: "HIGH (Critical)",
      csatScore: 4.8,
      totalTouchpoints: 142,
      lastInteraction: "10m yang lalu (WhatsApp API Timeout)",
      sentimentTrajectory: "Menurun (Perlu Escalation)",
      timeline: [
        { date: "17 Agu 2026", channel: "WhatsApp Official", event: "Eskalasi P1 API Gateway Timeout oleh Budi Santoso", status: "Critical" },
        { date: "10 Agu 2026", channel: "Email Enterprise", event: "Diskusi Pembaharuan Sertifikasi ISO 27001 Data Residency", status: "Resolved" },
        { date: "01 Agu 2026", channel: "Live WebChat", event: "Permintaan Penambahan 50 Lisensi Agent Tier BFSI", status: "Completed" }
      ]
    },
    {
      id: "CUST-002",
      name: "Halodoc Health Services",
      sector: "Healthcare & Telemed",
      badge: "HIPAA Compliant",
      ltv: "Rp 180.000.000 / Thn",
      churnRisk: "12%",
      churnLevel: "LOW (Stable)",
      csatScore: 4.9,
      totalTouchpoints: 58,
      lastInteraction: "25m yang lalu (Live WebChat)",
      sentimentTrajectory: "Sangat Positif",
      timeline: [
        { date: "17 Agu 2026", channel: "Live WebChat", event: "Inquiry penambahan 15 akun agent medis", status: "In Progress" },
        { date: "02 Agu 2026", channel: "WhatsApp Official", event: "Konfigurasi Masking Rekam Medis Pasien", status: "Completed" }
      ]
    },
    {
      id: "CUST-003",
      name: "Traveloka Indonesia",
      sector: "Travel Tech",
      badge: "Growth Enterprise",
      ltv: "Rp 620.000.000 / Thn",
      churnRisk: "42%",
      churnLevel: "MEDIUM (Upsell Target)",
      csatScore: 4.5,
      totalTouchpoints: 210,
      lastInteraction: "1 jam yang lalu (Email)",
      sentimentTrajectory: "Stabil / Inquiring",
      timeline: [
        { date: "17 Agu 2026", channel: "Email Enterprise", event: "Pertanyaan implementasi Auto QA & Sentiment Analytics", status: "Opportunity" }
      ]
    }
  ];

  const [selectedCust, setSelectedCust] = useState(customers[0]);

  return (
    <div className="p-4 md:p-5 space-y-4 max-w-7xl mx-auto overflow-y-auto h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 glass-panel p-4 md:p-5 rounded-xl border ${
        darkMode ? 'border-indigo-500/20' : 'border-indigo-200 bg-white shadow-sm'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="p-1.5 bg-indigo-600/20 rounded-lg text-indigo-500 border border-indigo-500/30">
              <Users className="w-4 h-4" />
            </div>
            <h1 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              ServeNow Insights — Lightweight Customer Data Platform (CDP)
            </h1>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/20 font-semibold">
              Fase 2 Expansion
            </span>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Reposisi 360 Customer View menjadi kategori produk CDP bernilai tinggi untuk pasar Indonesia (CAGR 37,95%).
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className={`p-2.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>CAGR CDP Indonesia</p>
            <p className="font-extrabold text-purple-600 dark:text-purple-400 text-sm">37.95% / thn</p>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Customer List Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          <h3 className={`text-[11px] font-bold uppercase tracking-wider px-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Customer 360 Profiles</h3>
          {customers.map((c) => {
            const isSelected = c.id === selectedCust.id;
            return (
              <div
                key={c.id}
                onClick={() => setSelectedCust(c)}
                className={`p-3 rounded-xl cursor-pointer transition-all border ${
                  isSelected 
                    ? darkMode ? 'bg-indigo-950/40 border-indigo-500/80 shadow-md' : 'bg-indigo-50 border-indigo-500 shadow-sm'
                    : darkMode ? 'glass-panel border-slate-800 hover:bg-slate-800/40' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between mb-1.5">
                  <div>
                    <h4 className={`font-bold text-xs ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{c.name}</h4>
                    <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{c.sector}</p>
                  </div>
                  <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded border ${
                    darkMode ? 'bg-slate-800 text-indigo-300 border-slate-700' : 'bg-slate-100 text-indigo-700 border-slate-200'
                  }`}>
                    {c.badge}
                  </span>
                </div>

                <div className={`flex items-center justify-between text-[10px] pt-1.5 border-t ${darkMode ? 'border-slate-800/80' : 'border-slate-100'}`}>
                  <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Risk: <strong className={c.churnRisk > '50%' ? 'text-rose-500' : 'text-emerald-500'}>{c.churnLevel}</strong></span>
                  <span className={`font-mono ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{c.ltv}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Customer 360 Detail View */}
        <div className="lg:col-span-8 space-y-4">
          {/* Customer Overview Banner */}
          <div className={`glass-panel p-4 rounded-xl border space-y-3 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <span className="text-[9px] font-bold text-indigo-500 font-mono">{selectedCust.id}</span>
                <h2 className={`text-base font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedCust.name}</h2>
                <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{selectedCust.sector} • Terakhir: {selectedCust.lastInteraction}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Touchpoints</p>
                  <p className={`text-sm font-bold font-mono ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedCust.totalTouchpoints} Kontak</p>
                </div>
                <div className={`text-right pl-3 border-l ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                  <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>CSAT Score</p>
                  <p className="text-sm font-bold text-emerald-600 font-mono">{selectedCust.csatScore} / 5.0</p>
                </div>
              </div>
            </div>

            {/* AI Insights & Predictive Churn */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className={`p-2.5 rounded-lg border space-y-0.5 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className={`text-[9px] font-semibold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Analisis Churn Risk</span>
                <p className={`font-bold text-xs ${selectedCust.churnRisk > '50%' ? 'text-rose-500' : 'text-emerald-600'}`}>
                  {selectedCust.churnLevel}
                </p>
                <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Trajektori: {selectedCust.sentimentTrajectory}</p>
              </div>

              <div className={`p-2.5 rounded-lg border space-y-0.5 ${
                darkMode 
                  ? 'bg-gradient-to-br from-indigo-950/40 to-slate-900 border-indigo-500/30' 
                  : 'bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200'
              }`}>
                <span className="text-[9px] text-purple-600 font-semibold uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-500" /> Rekomendasi Action AI
                </span>
                <p className={`font-semibold text-[11px] ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                  {selectedCust.churnRisk > '50%'
                    ? "Tugaskan Account Manager & eksekusi failover API BFSI."
                    : "Peluang Upsell: Module Auto QA 100% & Sentiment Analytics."}
                </p>
              </div>
            </div>
          </div>

          {/* Cross-Channel Touchpoint Timeline */}
          <div className={`glass-panel p-4 rounded-xl border space-y-3 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
            <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              <History className="w-3.5 h-3.5 text-indigo-500" /> Cross-Channel Interaction Timeline
            </h3>

            <div className={`relative pl-5 border-l-2 space-y-4 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              {selectedCust.timeline.map((event, idx) => (
                <div key={idx} className="relative group">
                  <span className={`absolute -left-[27px] top-0.5 w-3 h-3 rounded-full border-2 ${
                    event.status === 'Critical' 
                      ? 'bg-rose-500 border-rose-950 animate-pulse' 
                      : darkMode ? 'bg-indigo-500 border-indigo-950' : 'bg-indigo-600 border-white'
                  }`} />

                  <div className={`p-2.5 rounded-lg border space-y-0.5 transition-colors ${
                    darkMode ? 'bg-slate-900/90 border-slate-800 hover:border-indigo-500/50' : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
                  }`}>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-mono text-indigo-500 font-semibold">{event.date} • {event.channel}</span>
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                        event.status === 'Critical' ? 'bg-rose-500/20 text-rose-500' : 'bg-emerald-500/10 text-emerald-600'
                      }`}>
                        {event.status}
                      </span>
                    </div>
                    <p className={`text-xs font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{event.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
