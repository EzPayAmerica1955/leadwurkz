import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import SalesPipeline from './pages/SalesPipeline';
import AILeadManagement from './pages/AILeadManagement';
import ProjectManagement from './pages/ProjectManagement';
import FinancialBilling from './pages/FinancialBilling';
import MarketingTools from './pages/MarketingTools';
import Analytics from './pages/Analytics';
import './index.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Sales Pipeline', path: '/', icon: '📊' },
    { name: 'AI Lead Management', path: '/ai-leads', icon: '🤖' },
    { name: 'Project Management', path: '/projects', icon: '📋' },
    { name: 'Financial & Billing', path: '/finance', icon: '💰' },
    { name: 'Marketing Tools', path: '/marketing', icon: '📧' },
    { name: 'Analytics', path: '/analytics', icon: '📈' },
  ];

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Mobile menu button */}
        <div className="lg:hidden fixed top-4 left-4 z-50">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 bg-white rounded-lg shadow-lg"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 z-40 h-screen w-64 bg-gradient-to-b from-indigo-600 to-purple-600 text-white transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-indigo-500">
              <h1 className="text-2xl font-bold">LeadWurkz</h1>
              <p className="text-sm text-indigo-200 mt-1">AI-Powered Sales Platform</p>
            </div>

            <nav className="flex-1 overflow-y-auto p-4">
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="p-4 border-t border-indigo-500">
              <p className="text-xs text-indigo-200">
                © 2024 LeadWurkz. All rights reserved.
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="lg:ml-64 min-h-screen">
          <div className="p-8">
            <Routes>
              <Route path="/" element={<SalesPipeline />} />
              <Route path="/ai-leads" element={<AILeadManagement />} />
              <Route path="/projects" element={<ProjectManagement />} />
              <Route path="/finance" element={<FinancialBilling />} />
              <Route path="/marketing" element={<MarketingTools />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </div>
        </main>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
