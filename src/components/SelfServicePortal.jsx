import React, { useState } from 'react';
import { Bot, Sparkles, Send, DollarSign, RefreshCw, Cpu } from 'lucide-react';
import { generateAutonomousBotResponse } from '../services/geminiService';

export default function SelfServicePortal({ darkMode }) {
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Halo! Saya ServeNow Autonomous Bot (Powered by Gemini 1.5 Flash). Ada yang bisa saya bantu hari ini?' }
  ]);
  const [userQuery, setUserQuery] = useState('');
  const [containmentCount, setContainmentCount] = useState(142);
  const [escalatedCount, setEscalatedCount] = useState(38);
  const [isBotThinking, setIsBotThinking] = useState(false);

  const handleSend = async (queryText) => {
    const q = queryText || userQuery;
    if (!q.trim() || isBotThinking) return;

    const newMsgs = [...chatMessages, { sender: 'user', text: q }];
    setChatMessages(newMsgs);
    setUserQuery('');
    setIsBotThinking(true);

    try {
      const realBotResponse = await generateAutonomousBotResponse(q, chatMessages);
      setChatMessages([...newMsgs, { sender: 'bot', text: realBotResponse }]);
      
      const lower = q.toLowerCase();
      if (lower.includes('bicara') || lower.includes('manusia') || lower.includes('agent')) {
        setEscalatedCount(prev => prev + 1);
      } else {
        setContainmentCount(prev => prev + 1);
      }
    } catch (err) {
      console.error("Gagal mendapatkan respon Gemini Bot:", err);
      setChatMessages([...newMsgs, { 
        sender: 'bot', 
        text: `Terima kasih atas pesan Anda: "${q}". Tim AI ServeNow siap membantu pemrosesan tiket.` 
      }]);
      setContainmentCount(prev => prev + 1);
    } finally {
      setIsBotThinking(false);
    }
  };

  const totalSimulated = containmentCount + escalatedCount;
  const containmentRate = ((containmentCount / totalSimulated) * 100).toFixed(1);

  return (
    <div className="p-4 md:p-5 space-y-4 max-w-7xl mx-auto overflow-y-auto h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 glass-panel p-4 md:p-5 rounded-xl border ${
        darkMode ? 'border-indigo-500/20' : 'border-indigo-200 bg-white shadow-sm'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="p-1.5 bg-purple-600/20 rounded-lg text-purple-500 border border-purple-500/30">
              <Bot className="w-4 h-4" />
            </div>
            <h1 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Frontier Layer — Self-Service Portal & Autonomous AI Chatbot
            </h1>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/20 font-semibold flex items-center gap-1">
              <Cpu className="w-2.5 h-2.5 text-cyan-400" /> Gemini 1.5 Flash Bot
            </span>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Chatbot otonom mandiri yang dikembangkan di Fase 3. Target containment rate 40-60% di tahun pertama.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs shrink-0">
          <div className={`p-2.5 rounded-lg border text-center min-w-28 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Containment Target</p>
            <p className="font-extrabold text-purple-600 dark:text-purple-400 text-base">40 - 60%</p>
          </div>
          <div className={`p-2.5 rounded-lg border text-center min-w-28 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Biaya Self-Service</p>
            <p className="font-extrabold text-emerald-600 text-base">US$ 1.84</p>
          </div>
        </div>
      </div>

      {/* Grid Simulator & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Chatbot Simulator Window */}
        <div className={`lg:col-span-7 glass-panel p-4 rounded-xl border space-y-3 flex flex-col justify-between h-[380px] ${
          darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'
        }`}>
          <div className={`flex items-center justify-between border-b pb-2 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-purple-500" />
              </div>
              <div>
                <h3 className={`font-bold text-xs ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>ServeNow Autonomous Bot (Gemini Live)</h3>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Tergabung KB & NLP Engine</p>
              </div>
            </div>
            <span className="text-[9px] font-mono text-emerald-600 bg-emerald-500/10 px-1.5 py-0.2 rounded">ONLINE</span>
          </div>

          {/* Messages stream */}
          <div className="flex-1 overflow-y-auto space-y-2 p-1">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-sm p-2.5 rounded-lg text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : darkMode ? 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700' : 'bg-slate-100 text-slate-900 rounded-tl-none border border-slate-200'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isBotThinking && (
              <div className="flex justify-start">
                <div className={`p-2 rounded-lg text-xs flex items-center gap-2 ${darkMode ? 'bg-slate-800 text-purple-300' : 'bg-slate-100 text-purple-700'}`}>
                  <RefreshCw className="w-3 h-3 animate-spin text-purple-500" />
                  <span className="font-mono text-[10px]">Gemini AI sedang mengetik...</span>
                </div>
              </div>
            )}
          </div>

          {/* Preset Buttons & Input */}
          <div className={`space-y-1.5 pt-1.5 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="flex gap-1.5">
              <button
                onClick={() => handleSend("Bagaimana cara reset password akun agent?")}
                className={`text-[9px] px-2 py-0.5 rounded transition-colors ${
                  darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Reset Password
              </button>
              <button
                onClick={() => handleSend("Cek status tiket #TKT-8902")}
                className={`text-[9px] px-2 py-0.5 rounded transition-colors ${
                  darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Cek Status Tiket
              </button>
              <button
                onClick={() => handleSend("Saya mau bicara dengan agent manusia sekarang!")}
                className={`text-[9px] px-2 py-0.5 rounded transition-colors ${
                  darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Eskalasi Agent
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-1.5">
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Tanya Gemini Autonomous Bot..."
                className={`flex-1 p-2 rounded-lg border text-xs focus:outline-none focus:border-indigo-500 ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
              <button type="submit" disabled={isBotThinking} className="p-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Real-time Metrics & Unit Economics */}
        <div className="lg:col-span-5 space-y-3">
          <div className={`glass-panel p-4 rounded-xl border space-y-3 ${
            darkMode 
              ? 'border-purple-500/30 bg-gradient-to-br from-purple-950/20 to-slate-900' 
              : 'border-purple-200 bg-gradient-to-br from-purple-50/50 to-white shadow-sm'
          }`}>
            <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-purple-200' : 'text-purple-900'}`}>
              <Sparkles className="w-3.5 h-3.5 text-purple-500" /> Containment Analytics
            </h3>

            <div className={`p-3 rounded-lg border space-y-1.5 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex items-baseline justify-between">
                <span className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Containment Rate:</span>
                <span className="font-extrabold text-xl text-purple-600 dark:text-purple-300 font-mono">{containmentRate}%</span>
              </div>
              <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                <div className="bg-purple-500 h-full rounded-full" style={{ width: `${containmentRate}%` }} />
              </div>
              <p className={`text-[9px] italic ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Target Realistis: 40% - 60% (Fase 3)</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Self-Service</p>
                <p className="font-bold text-emerald-600 text-base mt-0.5">{containmentCount} Tiket</p>
              </div>
              <div className={`p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Eskalasi Agent</p>
                <p className="font-bold text-amber-500 text-base mt-0.5">{escalatedCount} Tiket</p>
              </div>
            </div>
          </div>

          <div className={`glass-panel p-4 rounded-xl border space-y-2 ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-white shadow-sm'}`}>
            <h3 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> Unit Economics Comparison
            </h3>
            <div className="space-y-1.5 text-xs">
              <div className={`flex justify-between p-2 rounded border text-[11px] ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Human Agent:</span>
                <span className="font-mono font-bold text-rose-500">US$ 13.50</span>
              </div>
              <div className={`flex justify-between p-2 rounded border text-[11px] ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Self-Service AI:</span>
                <span className="font-mono font-bold text-emerald-600">US$ 1.84</span>
              </div>
              <div className={`flex justify-between p-2 rounded border text-[11px] ${
                darkMode ? 'bg-indigo-950/40 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200'
              }`}>
                <span className="text-indigo-600 font-semibold">Penghematan Riil:</span>
                <span className="font-mono font-bold text-emerald-600">~ US$ 11.66 / contact</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
