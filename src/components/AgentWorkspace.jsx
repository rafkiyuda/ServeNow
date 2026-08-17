import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Building2, 
  BookOpen, 
  FileText, 
  ArrowUpRight, 
  Smile, 
  Meh, 
  Frown, 
  Zap,
  MessageCircle,
  Mail,
  Copy,
  Check,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { generateCopilotSuggestedReply, generateAutoSummary } from '../services/geminiService';

export default function AgentWorkspace({ tickets, activeTicketId, setActiveTicketId, darkMode }) {
  const activeTicket = tickets.find(t => t.id === activeTicketId) || tickets[0];
  const [replyText, setReplyText] = useState('');
  const [filterChannel, setFilterChannel] = useState('all');
  const [copiedKey, setCopiedKey] = useState(null);
  
  // Real Gemini AI State
  const [liveSuggestedReply, setLiveSuggestedReply] = useState(activeTicket?.copilot?.suggestedReply || '');
  const [liveAutoSummary, setLiveAutoSummary] = useState(activeTicket?.copilot?.autoSummary || '');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiSuccessMsg, setAiSuccessMsg] = useState(false);

  // Sync ticket change
  useEffect(() => {
    if (activeTicket) {
      setLiveSuggestedReply(activeTicket.copilot?.suggestedReply || '');
      setLiveAutoSummary(activeTicket.copilot?.autoSummary || '');
    }
  }, [activeTicketId]);

  const handleGenerateRealGeminiReply = async () => {
    setIsGeneratingAi(true);
    setAiSuccessMsg(false);
    try {
      const lastCustMsg = activeTicket.messages.filter(m => m.sender === 'customer').slice(-1)[0]?.text || activeTicket.category;
      const realReply = await generateCopilotSuggestedReply(lastCustMsg, activeTicket.customer);
      setLiveSuggestedReply(realReply);
      
      const realSummary = await generateAutoSummary(activeTicket.messages);
      setLiveAutoSummary(realSummary);
      
      setAiSuccessMsg(true);
      setTimeout(() => setAiSuccessMsg(false), 3000);
    } catch (err) {
      console.error("Error calling Gemini API:", err);
      alert(`Error Gemini API: ${err.message}`);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleApplySuggestedReply = () => {
    if (liveSuggestedReply) {
      setReplyText(liveSuggestedReply);
    }
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    activeTicket.messages.push({
      id: `m_${Date.now()}`,
      sender: 'agent',
      text: replyText,
      time: 'Sekarang'
    });
    setReplyText('');
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const filteredTickets = tickets.filter(t => {
    if (filterChannel === 'all') return true;
    return t.channel === filterChannel;
  });

  return (
    <div className="h-[calc(100vh-3.5rem)] flex overflow-hidden">
      {/* 1. LEFT PANEL: OMNICHANNEL INBOX */}
      <div className={`w-64 lg:w-72 border-r flex flex-col shrink-0 transition-colors duration-200 ${
        darkMode ? 'bg-[#0f172a] border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
      }`}>
        {/* Header & Filters */}
        <div className={`p-3 border-b space-y-2 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="flex items-center justify-between">
            <h2 className={`font-bold text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              <MessageCircle className="w-3.5 h-3.5 text-indigo-500" /> Omnichannel Inbox
            </h2>
            <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded-full bg-indigo-500/10 text-indigo-600 border border-indigo-500/20">
              {filteredTickets.length} Active
            </span>
          </div>

          <div className="relative">
            <Search className="w-3 h-3 absolute left-2.5 top-2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari tiket, nasabah, ID..."
              className={`w-full pl-7 pr-2 py-1 rounded text-[11px] border focus:outline-none focus:border-indigo-500 ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Channel Filters */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 text-[10px]">
            {['all', 'whatsapp', 'livechat', 'email'].map(ch => (
              <button
                key={ch}
                onClick={() => setFilterChannel(ch)}
                className={`px-2 py-0.5 rounded capitalize font-medium transition-colors shrink-0 ${
                  filterChannel === ch 
                    ? 'bg-indigo-600 text-white font-semibold' 
                    : darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Ticket List */}
        <div className={`flex-1 overflow-y-auto divide-y ${darkMode ? 'divide-slate-800/60' : 'divide-slate-200'}`}>
          {filteredTickets.map(ticket => {
            const isSelected = ticket.id === activeTicket.id;
            const isP1 = ticket.priority.includes('P1');
            return (
              <div
                key={ticket.id}
                onClick={() => setActiveTicketId(ticket.id)}
                className={`p-3 cursor-pointer transition-all relative ${
                  isSelected 
                    ? darkMode ? 'bg-indigo-950/30 border-l-3 border-indigo-500' : 'bg-indigo-50 border-l-3 border-indigo-600'
                    : darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-100'
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={ticket.customer.avatar}
                      alt={ticket.customer.name}
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-400/30"
                    />
                    <div className="min-w-0">
                      <p className={`text-xs font-semibold leading-tight truncate ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>{ticket.customer.name}</p>
                      <p className={`text-[9px] truncate ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{ticket.customer.company}</p>
                    </div>
                  </div>

                  <span className={`text-[9px] font-bold px-1 py-0.2 rounded shrink-0 ${
                    isP1 
                      ? 'bg-rose-500/20 text-rose-500 border border-rose-500/30 animate-pulse' 
                      : darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {ticket.priority}
                  </span>
                </div>

                <p className={`text-[11px] font-medium line-clamp-1 mb-1.5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {ticket.category}
                </p>

                <div className="flex items-center justify-between text-[9px]">
                  <span className={`flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {ticket.channel === 'whatsapp' && <MessageCircle className="w-3 h-3 text-emerald-500" />}
                    {ticket.channel === 'livechat' && <Zap className="w-3 h-3 text-cyan-500" />}
                    {ticket.channel === 'email' && <Mail className="w-3 h-3 text-purple-500" />}
                    {ticket.channelName}
                  </span>

                  <span className="flex items-center gap-0.5 font-mono text-amber-500 font-semibold">
                    <Clock className="w-2.5 h-2.5" /> SLA {ticket.slaMinutesLeft}m
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CENTER PANEL: ACTIVE CHAT THREAD */}
      <div className={`flex-1 flex flex-col min-w-0 border-r transition-colors duration-200 ${
        darkMode ? 'bg-[#0b0f19] border-slate-800' : 'bg-white border-slate-200'
      }`}>
        {/* Chat Thread Header */}
        <div className={`p-3 border-b flex items-center justify-between shrink-0 ${
          darkMode ? 'bg-[#0f172a]/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={activeTicket.customer.avatar}
              alt={activeTicket.customer.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/40 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className={`font-bold text-xs truncate ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{activeTicket.customer.name}</h3>
                <span className={`text-[9px] px-1.5 py-0.2 rounded font-medium border shrink-0 ${
                  darkMode ? 'bg-slate-800 text-indigo-300 border-slate-700' : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                }`}>
                  {activeTicket.customer.tier}
                </span>
              </div>
              <p className={`text-[10px] flex items-center gap-1 truncate ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                <span className="truncate">{activeTicket.customer.company}</span> • <span className="font-mono text-indigo-500 shrink-0">{activeTicket.id}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="text-right hidden sm:block">
              <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>SLA Timer</p>
              <p className="text-xs font-mono font-bold text-amber-500">{activeTicket.slaMinutesLeft} Menit</p>
            </div>
            <button className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold shadow transition-colors flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Selesai
            </button>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-3 overflow-y-auto space-y-3">
          <div className="text-center my-1">
            <span className={`text-[9px] px-2.5 py-0.5 rounded-full border ${
              darkMode ? 'text-slate-400 bg-slate-900 border-slate-800' : 'text-slate-500 bg-slate-100 border-slate-200'
            }`}>
              Percakapan Terenkripsi • Priority {activeTicket.priority} • {activeTicket.channelName}
            </span>
          </div>

          {activeTicket.messages.map((msg) => {
            const isCustomer = msg.sender === 'customer';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isCustomer ? 'items-start' : 'items-end'}`}
              >
                <div className={`flex items-center gap-1 mb-0.5 text-[9px] px-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <span>{isCustomer ? activeTicket.customer.name : activeTicket.assignedTo}</span>
                  <span>•</span>
                  <span>{msg.time}</span>
                </div>
                <div
                  className={`max-w-lg p-2.5 rounded-xl text-xs leading-relaxed ${
                    isCustomer
                      ? darkMode
                        ? 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/80 shadow-sm'
                        : 'bg-slate-100 text-slate-900 rounded-tl-none border border-slate-200 shadow-sm'
                      : 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-600/20 shadow-sm font-medium'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendReply} className={`p-3 border-t space-y-2 shrink-0 ${
          darkMode ? 'bg-[#0f172a]/90 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={handleApplySuggestedReply}
              className="px-2.5 py-1 rounded-md gradient-bg-copilot text-purple-700 dark:text-purple-200 font-semibold text-[11px] flex items-center gap-1 hover:opacity-90 transition-opacity border border-purple-500/30"
            >
              <Sparkles className="w-3 h-3 text-purple-500" />
              Gunakan Suggested Reply Copilot (1-Click)
            </button>
            <span className={`text-[9px] hidden sm:inline ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Tekan Enter untuk Mengirim</span>
          </div>

          <div className="relative">
            <textarea
              rows={2}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Tulis balasan nasabah atau klik Copilot..."
              className={`w-full p-2 rounded-lg border text-xs focus:outline-none focus:border-indigo-500 resize-none ${
                darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
            <button
              type="submit"
              className="absolute right-2 bottom-2 p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>

      {/* 3. RIGHT PANEL: SERVENOW COPILOT AI (REAL GEMINI INTEGRATION) */}
      <div className={`w-72 lg:w-80 border-l flex flex-col shrink-0 overflow-y-auto transition-colors duration-200 ${
        darkMode ? 'bg-[#0f172a] border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
      }`}>
        {/* Header */}
        <div className="p-3 border-b border-slate-800 gradient-bg-copilot flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <h3 className={`font-bold text-xs ${darkMode ? 'text-white' : 'text-purple-950'}`}>ServeNow Copilot AI</h3>
          </div>
          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/30 flex items-center gap-1">
            <Cpu className="w-2.5 h-2.5 text-cyan-400 animate-pulse" /> Gemini 1.5 Flash Live
          </span>
        </div>

        <div className="p-3 space-y-4 text-xs">
          {/* Real Gemini Trigger Banner */}
          <div className="p-2.5 rounded-lg bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-slate-900 border border-purple-500/40 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-purple-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Gemini AI Engine Real-Time
              </span>
              {aiSuccessMsg && (
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded border border-emerald-500/20">
                  Updated Live!
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-300">
              Generasikan respon balasan & ringkasan CRM secara langsung menggunakan Google Gemini 1.5 Flash API Key resmi Anda.
            </p>
            <button
              onClick={handleGenerateRealGeminiReply}
              disabled={isGeneratingAi}
              className="w-full py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded text-[10px] font-bold shadow transition-all flex items-center justify-center gap-1.5"
            >
              {isGeneratingAi ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin text-cyan-300" />
                  Mengontak Google Gemini API...
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  Generasi Respon Asli via Gemini API
                </>
              )}
            </button>
          </div>

          {/* Real-time Sentiment Gauge */}
          <div className={`glass-panel p-3 rounded-lg space-y-1.5 border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-semibold flex items-center gap-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {activeTicket.copilot.sentimentCode === 'frustrated' && <Frown className="w-3.5 h-3.5 text-rose-500" />}
                {activeTicket.copilot.sentimentCode === 'positive' && <Smile className="w-3.5 h-3.5 text-emerald-500" />}
                {activeTicket.copilot.sentimentCode === 'neutral' && <Meh className="w-3.5 h-3.5 text-blue-500" />}
                Customer Sentiment Index
              </span>
              <span className={`text-[11px] font-mono font-bold ${
                activeTicket.copilot.sentimentCode === 'frustrated' ? 'text-rose-500' : 'text-emerald-500'
              }`}>
                {activeTicket.customer.sentimentScore}/100
              </span>
            </div>

            <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
              <div
                className={`h-full transition-all duration-500 ${
                  activeTicket.customer.sentimentScore < 40 ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${activeTicket.customer.sentimentScore}%` }}
              />
            </div>
            <p className={`text-[10px] italic ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Status: <span className={`font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{activeTicket.copilot.sentiment}</span>
            </p>
          </div>

          {/* AI Suggested Reply Card */}
          <div className={`p-3 rounded-lg border space-y-2 shadow ${
            darkMode 
              ? 'bg-gradient-to-br from-indigo-950/60 via-purple-950/40 to-slate-900 border-purple-500/30' 
              : 'bg-gradient-to-br from-purple-50 via-indigo-50 to-white border-purple-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-bold flex items-center gap-1 ${darkMode ? 'text-purple-200' : 'text-purple-900'}`}>
                <Sparkles className="w-3 h-3 text-purple-500" /> Suggested Reply (Gemini Live)
              </span>
              <button
                onClick={() => copyToClipboard(liveSuggestedReply, 'reply')}
                className={`${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'} transition-colors`}
                title="Salin Teks"
              >
                {copiedKey === 'reply' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>

            <p className={`text-[11px] leading-relaxed p-2 rounded border italic min-h-[50px] ${
              darkMode ? 'bg-slate-900/80 text-slate-200 border-slate-800' : 'bg-white text-slate-800 border-purple-100 shadow-sm'
            }`}>
              "{liveSuggestedReply}"
            </p>

            <button
              onClick={handleApplySuggestedReply}
              className="w-full py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded text-[11px] font-semibold shadow transition-all flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3 h-3 text-amber-300" /> Masukkan Balasan (1-Click)
            </button>
          </div>

          {/* Triage & Smart Routing Reason */}
          <div className={`glass-panel p-2.5 rounded-lg space-y-1 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <span className={`text-[10px] font-bold flex items-center gap-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <Zap className="w-3 h-3 text-amber-500" /> Smart Routing Log
            </span>
            <p className={`text-[10px] leading-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {activeTicket.copilot.triageReason}
            </p>
          </div>

          {/* Automated CRM Summary Draft */}
          <div className={`glass-panel p-2.5 rounded-lg space-y-1.5 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-semibold flex items-center gap-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <FileText className="w-3 h-3 text-cyan-500" /> Automated CRM Summary
              </span>
              <span className="text-[8px] font-semibold text-cyan-600 bg-cyan-500/10 px-1 py-0.2 rounded">Gemini Draft</span>
            </div>
            <p className={`text-[10px] leading-relaxed p-2 rounded border ${
              darkMode ? 'bg-slate-900/90 text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-800 border-slate-200'
            }`}>
              {liveAutoSummary}
            </p>
          </div>

          {/* Contextual KB Recommendation */}
          <div className={`glass-panel p-2.5 rounded-lg space-y-1.5 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <span className={`text-[11px] font-semibold flex items-center gap-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <BookOpen className="w-3 h-3 text-indigo-500" /> Suggested KB & SOP
            </span>
            <div className="space-y-1.5">
              {activeTicket.copilot.suggestedKB.map(kb => (
                <div key={kb.id} className={`p-2 rounded border hover:border-indigo-500/50 transition-colors cursor-pointer group ${
                  darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="flex items-center justify-between text-[9px] text-indigo-500 mb-0.5">
                    <span>Relevansi: {kb.relevance}</span>
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  </div>
                  <p className={`text-[11px] font-medium leading-snug ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{kb.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Customer 360 Snapshot */}
          <div className={`glass-panel p-2.5 rounded-lg space-y-1.5 border-l-3 border-l-rose-500 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <span className={`text-[11px] font-semibold flex items-center gap-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <Building2 className="w-3 h-3 text-rose-500" /> Customer 360 Risk
            </span>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <div className={`p-1.5 rounded ${darkMode ? 'bg-slate-900/80' : 'bg-slate-100'}`}>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>LTV</p>
                <p className={`font-bold font-mono text-[10px] truncate ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>{activeTicket.customer.ltv}</p>
              </div>
              <div className={`p-1.5 rounded ${darkMode ? 'bg-slate-900/80' : 'bg-slate-100'}`}>
                <p className={`text-[9px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Churn Risk</p>
                <p className="font-bold text-rose-500 text-[10px] truncate">{activeTicket.customer.churnRisk}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
