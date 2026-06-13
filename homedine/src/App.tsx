import React, { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { CustomerHeader } from './components/CustomerHeader';
import { AdminSidebar } from './components/AdminSidebar';
import { CustomerStorefront } from './pages/CustomerStorefront';
import { AdminPanel } from './pages/AdminPanel';
import { Checkout } from './pages/Checkout';
import { OrderTracking } from './pages/OrderTracking';
import { About } from './pages/About';
import { Gallery } from './pages/Gallery';
import { 
  Airplay, ShieldCheck, ShoppingBag, Terminal, Sparkles, 
  HelpCircle, AlertTriangle, Eye, Bell, X, Check, Activity 
} from 'lucide-react';

function AppContent() {
  const { currentRole, setRole, cart, orders, toast, notifications, clearAllNotifications } = useApp();
  
  // Custom router state: 'home' | 'checkout' | 'tracking' | 'about' | 'gallery' | 'admin'
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [lastOrderId, setLastOrderId] = useState<string>('');
  
  // Admin sidebar sub-menu state: 'dashboard' | 'products' | 'inventory' | 'orders' | 'customers' | 'marketing' | 'coupons' | 'permissions' | 'settings'
  const [activeAdminMenu, setActiveAdminMenu] = useState<string>('dashboard');
  
  // Notification popover state
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const unreadNotifs = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] font-sans antialiased text-[#1E231E] select-none transition-colors duration-300">
      
      {/* ==================== GLOBAL DEPLOYMENT SWITCHER BAR ==================== */}
      <div className="bg-[#121612] text-[#DCECDD] px-4 md:px-8 py-2 border-b border-[#2C342C] text-xs flex flex-col sm:flex-row items-center justify-between gap-3 relative z-50">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-semibold tracking-wider uppercase font-mono text-[10px]">
            Homedine Deployment Control Platform
          </span>
          <span className="text-[9px] bg-[#1E2E1E] text-emerald-400 font-mono px-2 py-0.5 rounded-full font-bold border border-emerald-900">
            STABLE SANDBOX
          </span>
        </div>

        {/* Live dynamic metrics summary links */}
        <div className="hidden lg:flex items-center gap-4 text-[10px] text-gray-400 font-mono">
          <span>Active SKU Count: <strong className="text-white">6</strong></span>
          <span>Logs Ledger: <strong className="text-white">{orders.length} orders successfully synced</strong></span>
          <span>Security Policy: <strong className="text-emerald-400">RBAC Armed</strong></span>
        </div>

        {/* Layout Mode selectors */}
        <div className="flex items-center gap-2">
          
          <button
            onClick={() => {
              setCurrentPage('home');
              setRole('Customer');
            }}
            className={`px-3 py-1 rounded font-bold transition flex items-center gap-1 text-[11px] ${currentPage !== 'admin' ? 'bg-[#3b5a45] text-white shadow' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            <Eye className="w-3.5 h-3.5" />
            Customer Storefront
          </button>

          <button
            onClick={() => {
              setCurrentPage('admin');
              if (currentRole === 'Customer') {
                // Elevate automatically to Super Admin if moving to panel to prevent un-navigable states
                setRole('Super Admin');
              }
            }}
            className={`px-3 py-1 rounded font-bold transition flex items-center gap-1 text-[11px] ${currentPage === 'admin' ? 'bg-amber-600 text-white shadow' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Enterprise ERP Panel ({currentRole === 'Customer' ? 'Super Admin' : currentRole})
          </button>

          {/* Quick Notifications panel */}
          <div className="relative">
            <button 
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="p-1 px-2.5 bg-gray-800 hover:bg-gray-700 text-gray-100 rounded-lg flex items-center gap-1.5 transition text-[11px] font-bold"
              title="System Notifications Feed"
            >
              <Bell className="w-3.5 h-3.5" />
              {unreadNotifs > 0 && (
                <span className="bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {unreadNotifs}
                </span>
              )}
            </button>

            {/* Notifications Popover */}
            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-[#DDDCD9] rounded-xl shadow-2xl text-[#1E231E] z-50 overflow-hidden font-sans">
                <div className="p-3 bg-[#FAF9F6] border-b border-gray-200 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wide text-gray-400">System Messages Feed</span>
                  {unreadNotifs > 0 && (
                    <button 
                      onClick={clearAllNotifications}
                      className="text-[9px] text-[#3b5a45] hover:underline font-bold"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 p-1">
                  {notifications.map((notif) => (
                    <div key={notif.id} className={`p-3 text-[11px] ${notif.isRead ? 'opacity-65' : 'bg-[#FAF1EE]/30'}`}>
                      <div className="flex justify-between items-start">
                        <span className="font-extrabold text-gray-800 block leading-tight">{notif.title}</span>
                        {!notif.isRead && <span className="w-1.5 h-1.5 bg-[#3b5a45] rounded-full flex-shrink-0 mt-1" />}
                      </div>
                      <p className="text-gray-500 leading-normal mt-0.5">{notif.description}</p>
                      <span className="text-[9px] text-gray-400 font-mono block mt-1">
                        {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}

                  {notifications.length === 0 && (
                    <p className="text-xs text-center text-gray-400 py-6 italic">No messages recorded.</p>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ==================== SCREEN ROUTING DECISIONS ==================== */}
      
      {currentPage === 'admin' ? (
        
        // ==================== WORKSPACE ERP PANEL LAYOUT ====================
        <div className="flex-1 flex overflow-hidden">
          
          {/* Side Bar Left */}
          <AdminSidebar 
            onNavigate={(page) => {
              if (page === 'home') {
                setCurrentPage('home');
              }
            }}
            activeMenu={activeAdminMenu}
            setActiveMenu={setActiveAdminMenu}
          />

          {/* Right Work Environment */}
          <AdminPanel 
            onNavigate={(page) => {
              setCurrentPage(page);
            }}
            activeMenu={activeAdminMenu}
          />

        </div>

      ) : (

        // ==================== CUSTOMER STOREFRONT LAYOUT ====================
        <>
          {/* Main client top bar and floating shopping drawers */}
          <CustomerHeader 
            onNavigate={(page) => {
              setCurrentPage(page);
            }} 
            activeTab={currentPage}
          />
          
          <main className="flex-grow">
            {currentPage === 'home' && (
              <CustomerStorefront 
                onNavigate={(page) => {
                  setCurrentPage(page);
                }} 
              />
            )}

            {currentPage === 'checkout' && (
              <Checkout 
                onNavigate={(page) => {
                  setCurrentPage(page);
                }}
                onOrderCompleted={(orderId) => {
                  setLastOrderId(orderId);
                }}
              />
            )}

            {currentPage === 'tracking' && (
              <OrderTracking 
                onNavigate={(page) => {
                  setCurrentPage(page);
                }}
                lastOrderId={lastOrderId}
              />
            )}

            {currentPage === 'about' && (
              <About />
            )}

            {currentPage === 'gallery' && (
              <Gallery />
            )}
          </main>

          {/* Minimalist customer Footer */}
          <footer className="bg-[#1E231E] text-gray-400 border-t border-[#2C342C] py-8 text-center text-xs">
            <div className="max-w-7xl mx-auto px-4 space-y-3">
              <span className="font-serif text-lg font-bold text-[#E6F3E6] tracking-tight">Homedine</span>
              <p className="max-w-md mx-auto text-gray-500 leading-relaxed">
                Meticulously designed, premium wood and ceramic cookware assets tailored for high performance sustainable culinary spaces.
              </p>
              <p className="text-[10px] text-gray-600 font-mono">
                Powered by Cradle-to-Cradle Green Life Cycle Standard. © 2026 Homedine Ltd. All rights reserved.
              </p>
            </div>
          </footer>
        </>

      )}

      {/* ==================== COHESIVE POPUP ALERT TOAST ==================== */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1E231E] text-white border border-[#2C342C] p-4 rounded-xl shadow-2xl flex items-start gap-3 max-w-sm animate-slide-up">
          <div className="p-1 px-1.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs mt-0.5">
            ✓
          </div>
          <div className="space-y-0.5">
            <h4 className="font-bold text-xs text-gray-100 leading-tight block">{toast.title}</h4>
            <p className="text-[11px] text-gray-400 leading-normal">{toast.description}</p>
          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
