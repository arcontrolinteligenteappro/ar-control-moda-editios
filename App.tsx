import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Package, Menu, Sparkles } from 'lucide-react';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';
import AIAssistant from './components/AIAssistant';
import MainMenu from './components/MainMenu';
import Customers from './components/Customers';
import CashControl from './components/CashControl';

const AppContent: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { path: '/', label: 'Inicio', icon: LayoutDashboard },
    { path: '/pos', label: 'Venta', icon: ShoppingCart },
    { path: '/inventory', label: 'Items', icon: Package },
    { path: '/menu', label: 'Menú', icon: Menu },
  ];

  return (
    <div className="font-sans text-slate-900 bg-slate-50 min-h-screen">
      <main className="pb-0 md:pb-0">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pos" element={<POS />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/menu" element={<MainMenu />} />
          <Route path="/ai" element={<AIAssistant />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/cash" element={<CashControl />} />
          {/* Placeholder routes for unbuilt components, redirecting to menu or dashboard for now */}
          <Route path="/suppliers" element={<MainMenu />} /> 
          <Route path="/employees" element={<MainMenu />} />
          <Route path="/reports" element={<MainMenu />} />
          <Route path="/settings" element={<MainMenu />} />
        </Routes>
      </main>
      
      {/* Floating AI Button (Visible on all pages except AI page) */}
      {currentPath !== '/ai' && (
          <Link 
            to="/ai"
            className="fixed bottom-24 right-4 md:bottom-8 md:right-8 bg-gradient-to-tr from-rose-500 to-orange-500 text-white p-3 rounded-full shadow-lg shadow-orange-200 z-40 animate-in fade-in zoom-in"
          >
            <Sparkles size={24} />
          </Link>
      )}

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe md:relative md:border-t-0 md:hidden z-50">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const isActive = currentPath === item.path || (item.path === '/menu' && !['/', '/pos', '/inventory', '/ai'].includes(currentPath));
            const Icon = item.icon;
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`flex flex-col items-center py-3 px-4 transition-colors ${isActive ? 'text-rose-600' : 'text-slate-400'}`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop warning - This is a mobile-first app, but we want it usable on desktop too. */}
      <div className="hidden md:flex fixed top-0 left-0 bottom-0 w-20 bg-white border-r border-slate-200 flex-col items-center py-8 z-50">
        <div className="mb-8 w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            M
        </div>
        <div className="flex flex-col gap-6 w-full">
            {navItems.map((item) => {
                const isActive = currentPath === item.path || (item.path === '/menu' && !['/', '/pos', '/inventory', '/ai'].includes(currentPath));
                const Icon = item.icon;
                return (
                <Link 
                    key={item.path} 
                    to={item.path} 
                    className={`flex flex-col items-center justify-center py-3 w-full border-l-4 transition-all ${isActive ? 'border-rose-600 text-rose-600 bg-rose-50' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                >
                    <Icon size={24} />
                </Link>
                );
            })}
        </div>
      </div>
      
      {/* Spacer for desktop sidebar */}
      <div className="hidden md:block w-20 h-full fixed top-0 left-0 bg-transparent -z-10" />
      <div className="md:pl-20 min-h-screen">
           {/* Re-render routes inside the padded area for desktop */}
      </div>

    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;