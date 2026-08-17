import React, { useState } from 'react';
import { TrendingUp, Calendar, CheckCircle2, Calculator } from 'lucide-react';
import { FINANCIAL_CASE_MODEL } from '../data/mockData';

export default function FinancialDashboard({ darkMode }) {
  const { productInvestment, npv3Year, irr, roi3Year, paybackYears, roadmapPhases, costPerContact } = FINANCIAL_CASE_MODEL;

  // Interactive OpEx Calculator State
  const [monthlyContacts, setMonthlyContacts] = useState(50000);
  const [containmentPercent, setContainmentPercent] = useState(45);

  const deflectedContacts = Math.round((monthlyContacts * containmentPercent) / 100);
  const monthlySavingsUSD = (deflectedContacts * costPerContact.savingsPerContact).toFixed(0);
  const monthlySavingsIDR = ((monthlySavingsUSD * 16000) / 1000000000).toFixed(2);

  return (
    <div className="p-4 md:p-5 space-y-4 max-w-7xl mx-auto overflow-y-auto h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 glass-panel p-4 md:p-5 rounded-xl border ${
        darkMode ? 'border-indigo-500/20' : 'border-indigo-200 bg-white shadow-sm'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="p-1.5 bg-emerald-600/20 rounded-lg text-emerald-500 border border-emerald-500/30">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h1 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Executive Financial Case & 3-Phase Innovation Roadmap
            </h1>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold">
              COMPFEST 18 Financial Model
            </span>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Detail analisis kelayakan investasi transformasi produk & inovasi ServeNow (NPV Rp 2.80M, IRR 33.1%, Payback 2.15 tahun).
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className={`p-2.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>NPV (3 Thn @ 15%)</p>
            <p className="font-extrabold text-emerald-600 font-mono text-sm">Rp 2.80 Miliar</p>
          </div>
          <div className={`p-2.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>IRR Rate</p>
            <p className="font-extrabold text-cyan-600 font-mono text-sm">33.1% IRR</p>
          </div>
        </div>
      </div>

      {/* Financial Key Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className={`glass-panel p-3.5 rounded-xl border space-y-0.5 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>NPV (Net Present Value)</p>
          <h3 className="text-xl font-extrabold text-emerald-600 font-mono">Rp {npv3Year} Miliar</h3>
          <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Discount WACC: <span className={`font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>15.0%</span></p>
          <p className="text-[9px] text-emerald-600 font-semibold pt-0.5">✓ Investasi Layak</p>
        </div>

        <div className={`glass-panel p-3.5 rounded-xl border space-y-0.5 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Internal Rate of Return</p>
          <h3 className="text-xl font-extrabold text-cyan-600 font-mono">{irr}%</h3>
          <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Jauh di atas hurdle 15.0%</p>
          <p className="text-[9px] text-cyan-600 font-semibold pt-0.5">✓ Tingkat Pengembalian Tinggi</p>
        </div>

        <div className={`glass-panel p-3.5 rounded-xl border space-y-0.5 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>3-Year ROI</p>
          <h3 className="text-xl font-extrabold text-purple-600 font-mono">{roi3Year}%</h3>
          <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Laba bersih 3 tahun</p>
          <p className="text-[9px] text-purple-600 font-semibold pt-0.5">✓ Hampir 2x nilai investasi</p>
        </div>

        <div className={`glass-panel p-3.5 rounded-xl border space-y-0.5 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <p className={`text-[9px] font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Payback Period</p>
          <h3 className="text-xl font-extrabold text-amber-500 font-mono">{paybackYears} Tahun</h3>
          <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Balik modal pertengahan thn-3</p>
          <p className="text-[9px] text-amber-500 font-semibold pt-0.5">✓ Modal Kembali Cepat</p>
        </div>
      </div>

      {/* 3-Phase Innovation Roadmap Timeline */}
      <div className={`glass-panel p-4 rounded-xl border space-y-4 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              <Calendar className="w-4 h-4 text-indigo-500" /> Pentahapan Roadmap Inovasi Produk (3 Fase)
            </h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Urutan pengembangan fitur dari Hero Feature, Expansion, hingga Frontier AI</p>
          </div>
          <span className={`text-[10px] font-mono ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Investasi Product: Rp {productInvestment} Miliar</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roadmapPhases.map((phase, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-3 ${
                idx === 0 
                  ? darkMode 
                    ? 'bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-slate-900 border-indigo-500/50 shadow-md'
                    : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-white border-indigo-200 shadow-sm'
                  : darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                    idx === 0 ? 'bg-indigo-600 text-white' : darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {phase.phase}
                  </span>
                  <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-300 font-semibold">{phase.timeline}</span>
                </div>

                <p className={`text-[11px] font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Budget: <strong className={darkMode ? 'text-slate-200' : 'text-slate-900'}>{phase.budget}</strong>
                </p>

                <div className={`space-y-1 pt-1.5 border-t ${darkMode ? 'border-slate-800/80' : 'border-slate-200'}`}>
                  <p className={`text-[9px] font-bold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Fitur Utama:</p>
                  <ul className={`space-y-1 text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {phase.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={`pt-2 border-t text-[11px] ${darkMode ? 'border-slate-800/80' : 'border-slate-200'}`}>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Target Dampak:</p>
                <p className="font-semibold text-indigo-600 dark:text-indigo-300 text-[11px]">{phase.goal}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive OpEx Savings Calculator */}
      <div className={`glass-panel p-4 rounded-xl border space-y-4 ${
        darkMode 
          ? 'border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 to-slate-900' 
          : 'border-indigo-200 bg-gradient-to-br from-indigo-50/50 to-white shadow-sm'
      }`}>
        <div className={`flex items-center justify-between border-b pb-2 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-indigo-200' : 'text-indigo-950'}`}>
            <Calculator className="w-4 h-4 text-indigo-500" /> Interactive OpEx Savings Calculator
          </h3>
          <span className="text-[9px] font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded">
            Human US$13.50 vs Bot US$1.84
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-3 text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className={`font-semibold text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Jumlah Tiket Bulanan:</span>
                <span className="font-mono font-bold text-indigo-600 text-[11px]">{monthlyContacts.toLocaleString()} Kontak</span>
              </div>
              <input
                type="range"
                min="10000"
                max="200000"
                step="5000"
                value={monthlyContacts}
                onChange={(e) => setMonthlyContacts(Number(e.target.value))}
                className="w-full accent-indigo-600 bg-slate-200 dark:bg-slate-800 rounded cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className={`font-semibold text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Deflection Rate (%):</span>
                <span className="font-mono font-bold text-purple-600 text-[11px]">{containmentPercent}% Deflected</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                step="5"
                value={containmentPercent}
                onChange={(e) => setContainmentPercent(Number(e.target.value))}
                className="w-full accent-purple-600 bg-slate-200 dark:bg-slate-800 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Result Box */}
          <div className={`lg:col-span-6 p-4 rounded-xl border space-y-2 ${
            darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <p className={`text-[10px] font-semibold uppercase ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Hasil Penghematan OpEx Bulanan</p>
            <div className="flex items-baseline gap-2">
              <h4 className="text-2xl font-extrabold text-emerald-600 font-mono">US$ {Number(monthlySavingsUSD).toLocaleString()}</h4>
              <span className={`text-xs font-bold font-mono ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>(~ Rp {monthlySavingsIDR} Miliar/Bln)</span>
            </div>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <strong className={darkMode ? 'text-slate-200' : 'text-slate-900'}>{deflectedContacts.toLocaleString()} kontak</strong> berhasil ditangani otomatis via Self-Service AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
