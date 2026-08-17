import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Lock, Building, Landmark, Stethoscope, CheckCircle2, Server, KeyRound, FileCheck } from 'lucide-react';
import { COMPLIANCE_PRESETS } from '../data/mockData';

export default function VerticalSolutions({ darkMode }) {
  const [selectedPreset, setSelectedPreset] = useState(COMPLIANCE_PRESETS[0]);
  const [localResidencyActive, setLocalResidencyActive] = useState(true);
  const [auditLogActive, setAuditLogActive] = useState(true);
  const [aesEncryptionActive, setAesEncryptionActive] = useState(true);

  return (
    <div className="p-4 md:p-5 space-y-4 max-w-7xl mx-auto overflow-y-auto h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 glass-panel p-4 md:p-5 rounded-xl border ${
        darkMode ? 'border-indigo-500/20' : 'border-indigo-200 bg-white shadow-sm'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="p-1.5 bg-cyan-600/20 rounded-lg text-cyan-500 border border-cyan-500/30">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <h1 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Vertical Solutions & Enterprise Compliance Center
            </h1>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 border border-cyan-500/20 font-semibold">
              BFSI & Government Grade
            </span>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Diferensiasi ServeNow: Dukungan regulasi lokal Indonesia, Local Data Residency, dan sertifikasi OJK/Kominfo.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className={`p-2.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Local Compliance</p>
            <p className="font-extrabold text-cyan-600 dark:text-cyan-400 text-xs">100% Data Di Indonesia</p>
          </div>
        </div>
      </div>

      {/* Preset Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {COMPLIANCE_PRESETS.map((p) => {
          const isSelected = p.id === selectedPreset.id;
          return (
            <div
              key={p.id}
              onClick={() => setSelectedPreset(p)}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${
                isSelected 
                  ? darkMode ? 'bg-cyan-950/30 border-cyan-500 shadow-md' : 'bg-cyan-50 border-cyan-500 shadow-sm'
                  : darkMode ? 'glass-panel border-slate-800 hover:bg-slate-800/40' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-bold text-cyan-600 bg-cyan-500/10 px-1.5 py-0.2 rounded border border-cyan-500/20">
                  {p.badge}
                </span>
                {p.id === 'bfsi' && <Landmark className="w-4 h-4 text-indigo-500" />}
                {p.id === 'gov' && <Building className="w-4 h-4 text-cyan-500" />}
                {p.id === 'healthcare' && <Stethoscope className="w-4 h-4 text-emerald-500" />}
              </div>

              <h3 className={`font-extrabold text-sm mb-0.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{p.name}</h3>
              <p className={`text-[11px] mb-2 truncate ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{p.dataResidency}</p>

              <div className={`space-y-0.5 pt-1.5 border-t text-[10px] ${darkMode ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-700'}`}>
                {p.certifications.map((c, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Compliance Config Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Interactive Controls */}
        <div className={`lg:col-span-6 glass-panel p-4 rounded-xl border space-y-4 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
          <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            <Lock className="w-3.5 h-3.5 text-cyan-500" /> Security Policy Controls ({selectedPreset.name})
          </h3>

          <div className="space-y-3 text-xs">
            {/* Toggle 1 */}
            <div className={`flex items-center justify-between p-3 rounded-lg border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-2.5">
                <Server className="w-3.5 h-3.5 text-indigo-500" />
                <div>
                  <p className={`font-semibold text-xs ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>Local Data Residency (Tier-4 RI)</p>
                  <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Log & data nasabah berada di wilayah RI</p>
                </div>
              </div>
              <button
                onClick={() => setLocalResidencyActive(!localResidencyActive)}
                className={`w-9 h-5 rounded-full transition-colors relative ${localResidencyActive ? 'bg-cyan-500' : 'bg-slate-400'}`}
              >
                <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${localResidencyActive ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>

            {/* Toggle 2 */}
            <div className={`flex items-center justify-between p-3 rounded-lg border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-2.5">
                <FileCheck className="w-3.5 h-3.5 text-cyan-500" />
                <div>
                  <p className={`font-semibold text-xs ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>Audit Log Real-Time (OJK / BI)</p>
                  <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Audit trail otomatis setiap perubahan tiket</p>
                </div>
              </div>
              <button
                onClick={() => setAuditLogActive(!auditLogActive)}
                className={`w-9 h-5 rounded-full transition-colors relative ${auditLogActive ? 'bg-cyan-500' : 'bg-slate-400'}`}
              >
                <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${auditLogActive ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>

            {/* Toggle 3 */}
            <div className={`flex items-center justify-between p-3 rounded-lg border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-2.5">
                <KeyRound className="w-3.5 h-3.5 text-emerald-500" />
                <div>
                  <p className={`font-semibold text-xs ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>AES-256 Encryption at Rest</p>
                  <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Enkripsi transaksi & data perbankan</p>
                </div>
              </div>
              <button
                onClick={() => setAesEncryptionActive(!aesEncryptionActive)}
                className={`w-9 h-5 rounded-full transition-colors relative ${aesEncryptionActive ? 'bg-cyan-500' : 'bg-slate-400'}`}
              >
                <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${aesEncryptionActive ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Compliance Certification Status Box */}
        <div className={`lg:col-span-6 glass-panel p-4 rounded-xl border space-y-3 ${
          darkMode 
            ? 'border-cyan-500/30 bg-gradient-to-br from-cyan-950/20 to-slate-900' 
            : 'border-cyan-200 bg-gradient-to-br from-cyan-50/50 to-white shadow-sm'
        }`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-cyan-200' : 'text-cyan-900'}`}>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Status Compliance & Sertifikasi
            </h3>
            <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-600 px-1.5 py-0.2 rounded border border-emerald-500/20">
              AUDITED
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div>
                <p className={`font-bold text-xs ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>ISO 27001:2022 (InfoSec)</p>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Manajemen Keamanan Informasi</p>
              </div>
              <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded">Lulus Audit</span>
            </div>

            <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div>
                <p className={`font-bold text-xs ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>PSE Terdaftar Kominfo RI</p>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Penyelenggara Sistem Elektronik Resmi</p>
              </div>
              <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded">Terverifikasi</span>
            </div>

            <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div>
                <p className={`font-bold text-xs ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>Regulasi UU PDP No. 27/2022</p>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Perlindungan Data Pribadi Indonesia</p>
              </div>
              <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded">Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
