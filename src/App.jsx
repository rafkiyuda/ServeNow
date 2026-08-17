import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AgentWorkspace from './components/AgentWorkspace';
import SmartRouting from './components/SmartRouting';
import SupervisorDashboard from './components/SupervisorDashboard';
import CustomerCDP from './components/CustomerCDP';
import VerticalSolutions from './components/VerticalSolutions';
import SelfServicePortal from './components/SelfServicePortal';
import FinancialDashboard from './components/FinancialDashboard';
import { INITIAL_TICKETS, SUPERVISOR_METRICS } from './data/mockData';

export default function App() {
  const [activeModule, setActiveModule] = useState('agent-workspace');
  const [darkMode, setDarkMode] = useState(true); // default existing dark mode
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [activeTicketId, setActiveTicketId] = useState(INITIAL_TICKETS[0].id);

  return (
    <div className={`${darkMode ? 'dark bg-[#0b0f19] text-slate-100' : 'bg-slate-50 text-slate-800'} min-h-screen flex flex-col font-['Plus_Jakarta_Sans',sans-serif] transition-colors duration-200`}>
      {/* Top Navbar */}
      <Navbar
        activeModule={activeModule}
        activeTicketsCount={tickets.filter(t => t.status === 'Open').length}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Navigation */}
        <Sidebar
          activeModule={activeModule}
          setActiveModule={setActiveModule}
          darkMode={darkMode}
        />

        {/* Dynamic View Content */}
        <main className={`flex-1 overflow-hidden ${darkMode ? 'bg-[#0b0f19]' : 'bg-slate-50'}`}>
          {activeModule === 'agent-workspace' && (
            <AgentWorkspace
              tickets={tickets}
              activeTicketId={activeTicketId}
              setActiveTicketId={setActiveTicketId}
              darkMode={darkMode}
            />
          )}

          {activeModule === 'smart-routing' && (
            <SmartRouting darkMode={darkMode} />
          )}

          {activeModule === 'supervisor-qa' && (
            <SupervisorDashboard
              metrics={SUPERVISOR_METRICS}
              darkMode={darkMode}
            />
          )}

          {activeModule === 'customer-cdp' && (
            <CustomerCDP darkMode={darkMode} />
          )}

          {activeModule === 'vertical-compliance' && (
            <VerticalSolutions darkMode={darkMode} />
          )}

          {activeModule === 'self-service' && (
            <SelfServicePortal darkMode={darkMode} />
          )}

          {activeModule === 'financial-roi' && (
            <FinancialDashboard darkMode={darkMode} />
          )}
        </main>
      </div>
    </div>
  );
}
