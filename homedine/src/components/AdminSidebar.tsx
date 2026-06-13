import React from 'react';
import { useApp } from '../contexts/AppContext';
import { 
  BarChart3, Package, Layers, ShoppingCart, Users, Megaphone, 
  Settings, Key, AlertTriangle, HelpCircle, ArrowLeftRight, CreditCard, ChevronLeft, LogOut
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  onNavigate: (page: string) => void;
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
}

export const AdminSidebar: React.FC<SidebarProps> = ({ onNavigate, activeMenu, setActiveMenu }) => {
  const { currentRole, setRole, triggerToast } = useApp();

  // Role permissions checking helper
  const isTabAllowed = (tab: string): boolean => {
    switch (currentRole) {
      case 'Super Admin':
      case 'Store Owner':
        return true; // Total Access
      case 'Store Manager':
        return tab !== 'permissions'; // Lacks permission reconfiguration
      case 'Inventory Manager':
        return ['dashboard', 'products', 'inventory'].includes(tab);
      case 'Marketing Manager':
        return ['dashboard', 'marketing', 'coupons'].includes(tab);
      case 'Customer Support':
        return ['dashboard', 'orders', 'customers'].includes(tab);
      case 'Finance Staff':
        return ['dashboard', 'orders', 'finance'].includes(tab);
      default:
        return false;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Overview Metrics', icon: BarChart3, category: 'Analytics' },
    { id: 'products', label: 'Product Catalog', icon: Package, category: 'Inventory' },
    { id: 'inventory', label: 'Stock & Storage', icon: Layers, category: 'Inventory' },
    { id: 'orders', label: 'Order Processing', icon: ShoppingCart, category: 'Sales' },
    { id: 'customers', label: 'Customer Profiles', icon: Users, category: 'CRM' },
    { id: 'marketing', label: 'Campaigns', icon: Megaphone, category: 'Growth' },
    { id: 'coupons', label: 'Special Coupons', icon: CreditCard, category: 'Growth' },
    { id: 'permissions', label: 'Roles & Privileges', icon: Key, category: 'Security' },
    { id: 'settings', label: 'Store Settings', icon: Settings, category: 'Security' }
  ];

  return (
    <div className="w-64 bg-[#1E231E] text-gray-300 min-h-screen flex flex-col border-r border-[#2C342C] shadow-lg">
      
      {/* Brand logo at the top */}
      <div className="p-6 border-b border-[#2C342C] bg-[#171B17]">
        <div className="flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-[#E6F3E6] tracking-tight">
            Homedine ERP
          </span>
          <span className="text-[10px] bg-[#3B4D3B] text-[#DCECDD] font-mono font-bold px-2 py-0.5 rounded-full">
            v2.8
          </span>
        </div>
        <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold font-mono">
          Enterprise Center
        </p>
      </div>

      {/* Role State Banner */}
      <div className="mx-4 my-4 p-3 bg-[#262C26] rounded-lg border border-[#3E473E] text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-gray-400 font-medium">Session:</span>
          <span className="font-bold text-white text-[11px] truncate" title={currentRole}>
            {currentRole}
          </span>
        </div>
        <p className="text-[10px] text-gray-400 mt-1 leading-tight">
          Permissions limited strictly to workspace privileges.
        </p>
      </div>

      {/* Structured Category Navigation */}
      <div className="flex-1 px-4 py-2 space-y-6 overflow-y-auto">
        
        {/* We can group navigation menu items by their custom enterprise category */}
        {['Analytics', 'Inventory', 'Sales', 'CRM', 'Growth', 'Security'].map((catName) => {
          const itemsInCat = menuItems.filter(item => item.category === catName && isTabAllowed(item.id));
          if (itemsInCat.length === 0) return null;

          return (
            <div key={catName} className="space-y-1.5">
              <h4 className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider pl-2.5">
                {catName}
              </h4>
              <div className="space-y-0.5">
                {itemsInCat.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveMenu(item.id)}
                      className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-md text-xs font-semibold tracking-wide transition-all ${isActive ? 'bg-[#3b5a45] text-white shadow-xs' : 'text-gray-400 hover:bg-[#282F28] hover:text-white'}`}
                    >
                      <IconComponent className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

      </div>

      {/* Bottom controls */}
      <div className="p-4 border-t border-[#171B17] bg-[#171B17] flex flex-col gap-2">
        <button
          onClick={() => {
            setRole('Customer');
            onNavigate('home');
          }}
          className="w-full bg-gray-800 text-white rounded-md py-2.5 px-3 text-xs font-bold hover:bg-gray-700 active:scale-98 transition flex items-center justify-center gap-2"
        >
          <LogOut className="w-3.5 h-3.5" />
          Exit to Customer Shop
        </button>
        <p className="text-[10px] text-center text-gray-500 font-mono">
          © 2026 Homedine Ltd.
        </p>
      </div>

    </div>
  );
};
