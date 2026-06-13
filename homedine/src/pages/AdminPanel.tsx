import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { 
  BarChart3, Package, Layers, ShoppingCart, Users, Megaphone, 
  Settings, Key, Plus, Trash2, Edit2, CheckCircle, RefreshCw, 
  Search, Filter, ChevronRight, FileText, ArrowUpDown, Tag, AlertTriangle, ToggleLeft, ToggleRight
} from 'lucide-react';
import { OrderStatus, Product, Coupon, MarketingCampaign, UserRole } from '../types';

interface AdminPanelProps {
  onNavigate: (page: string) => void;
  activeMenu: string;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onNavigate, activeMenu }) => {
  const { 
    products, coupons, customers, campaigns, orders, adjustments, notifications,
    addProduct, updateProduct, deleteProduct, adjustStock, updateOrderStatus, 
    addCoupon, toggleCouponActive, addCampaign, updateCampaignStatus, updateCustomerNotes,
    currentRole, setRole, triggerToast 
  } = useApp();

  // Search, limiters & filters local state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modal toggle triggers
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);
  const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
  const [viewingOrder, setViewingOrder] = useState<any>(null);
  const [viewingCustomer, setViewingCustomer] = useState<any>(null);

  // Form states
  const [prodForm, setProdForm] = useState({
    name: '',
    sku: '',
    category: 'Cookware',
    brand: 'Homedine',
    price: '',
    salePrice: '',
    stock: '',
    description: '',
    colors: '#3b5a45,#cfba97,#4da1a9',
    tags: 'Eco,Kitchen,Staple',
    badge: 'New' as any
  });
  const [prodFormErrors, setProdFormErrors] = useState<Record<string, string>>({});

  const [couponForm, setCouponForm] = useState({
    code: '',
    discountType: 'Percentage' as 'Percentage' | 'Fixed Amount',
    discountValue: '',
    minSubtotalRequired: '',
    usageLimit: '',
    description: ''
  });

  const [campaignForm, setCampaignForm] = useState({
    name: '',
    channel: 'Social' as any,
    startDate: '',
    endDate: '',
    budget: '',
    description: ''
  });

  const [adjForm, setAdjForm] = useState({
    productId: '',
    quantityChange: '',
    adjustmentType: 'Restock' as any,
    warehouse: 'Main Hub Depot',
    reason: ''
  });

  const [crmNote, setCrmNote] = useState('');

  // 1. Calculations dashboard
  const activeOrdersCount = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const grossRevenue = orders
    .filter(o => o.status !== 'Cancelled' && o.paymentStatus === 'Paid')
    .reduce((acc, o) => acc + o.total, 0);
  
  const lowStockCount = products.filter(p => p.stock <= 10).length;
  const totalCustomers = customers.length;

  // Custom visual SVG chart computations mock
  const monthlyRevenueData = [
    { label: 'Jan', amount: 8400 },
    { label: 'Feb', amount: 9600 },
    { label: 'Mar', amount: 11200 },
    { label: 'Apr', amount: 14800 },
    { label: 'May', amount: 19500 },
    { label: 'Jun', amount: grossRevenue + 8000 } // real order values synced dynamically!
  ];

  const maxRevenueVal = Math.max(...monthlyRevenueData.map(v => v.amount));

  // Add Product form validation & submits
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!prodForm.name.trim()) errs.name = 'Product label name required';
    if (!prodForm.sku.trim()) errs.sku = 'Stockkeeping SKU code required';
    if (!prodForm.price || Number(prodForm.price) <= 0) errs.price = 'Valid numeric price required';
    if (!prodForm.stock || Number(prodForm.stock) < 0) errs.stock = 'Default stock amount required';

    if (Object.keys(errs).length > 0) {
      setProdFormErrors(errs);
      return;
    }

    addProduct({
      name: prodForm.name,
      sku: prodForm.sku,
      category: prodForm.category,
      brand: prodForm.brand,
      price: Number(prodForm.price),
      salePrice: prodForm.salePrice ? Number(prodForm.salePrice) : undefined,
      stock: Number(prodForm.stock),
      images: ['https://images.unsplash.com/photo-1596790011558-b160bfdb1535?auto=format&fit=crop&q=80&w=600'], // gorgeous ceramic plate placeholder
      description: prodForm.description || 'Premium eco alternative kitchen accessory.',
      specifications: {
        'Eco Grade': 'A+++ Standard certification',
        'Fabrication': 'Carbon negative assembly'
      },
      tags: prodForm.tags.split(','),
      colors: prodForm.colors.split(','),
      badge: prodForm.badge
    });

    setIsProductModalOpen(false);
    setProdForm({
      name: '',
      sku: '',
      category: 'Cookware',
      brand: 'Homedine',
      price: '',
      salePrice: '',
      stock: '',
      description: '',
      colors: '#3b5a45,#cfba97,#4da1a9',
      tags: 'Eco,Kitchen,Staple',
      badge: 'New'
    });
    setProdFormErrors({});
  };

  // Coupon Creation
  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponForm.code.trim()) return;

    addCoupon({
      code: couponForm.code.toUpperCase().trim(),
      discountType: couponForm.discountType,
      discountValue: Number(couponForm.discountValue || 10),
      minSubtotalRequired: Number(couponForm.minSubtotalRequired || 20),
      usageLimit: Number(couponForm.usageLimit || 100),
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2226-12-31',
      isActive: true,
      description: couponForm.description || 'Global promotional discount voucher.'
    });

    setIsCouponModalOpen(false);
    setCouponForm({
      code: '',
      discountType: 'Percentage',
      discountValue: '',
      minSubtotalRequired: '',
      usageLimit: '',
      description: ''
    });
  };

  // Campaign Scheduler
  const handleCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignForm.name.trim()) return;

    addCampaign({
      name: campaignForm.name,
      channel: campaignForm.channel,
      startDate: campaignForm.startDate || new Date().toISOString().split('T')[0],
      endDate: campaignForm.endDate || '2026-12-31',
      budget: Number(campaignForm.budget || 500),
      status: 'Draft',
      description: campaignForm.description || 'New sustainable outreach launch.'
    });

    setIsCampaignModalOpen(false);
    setCampaignForm({
      name: '',
      channel: 'Social',
      startDate: '',
      endDate: '',
      budget: '',
      description: ''
    });
  };

  // Stock Adjustment Manual logs
  const handleAdjustmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjForm.productId || !adjForm.quantityChange) return;

    adjustStock(
      adjForm.productId,
      Number(adjForm.quantityChange),
      adjForm.adjustmentType,
      adjForm.warehouse,
      adjForm.reason || 'Manual ledger audit correction.',
      'Staff Operator'
    );

    setIsAdjustmentModalOpen(false);
    setAdjForm({
      productId: '',
      quantityChange: '',
      adjustmentType: 'Restock',
      warehouse: 'Main Hub Depot',
      reason: ''
    });
  };

  const handleUpdateCrmNotes = (id: string) => {
    updateCustomerNotes(id, crmNote);
    const updatedUser = customers.find(c => c.id === id);
    if (updatedUser) {
      setViewingCustomer({ ...updatedUser, internalNotes: crmNote });
    }
    setCrmNote('');
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8 bg-[#FAF9F6]">
      
      {/* Upper Context Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-5 mb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#3b5a45] block">Administration Workspace</span>
          <h1 className="font-serif text-2xl font-bold text-[#1E231E] capitalize">
            {activeMenu.replace('permissions', 'Roles & Permissions Matrix')} Panel
          </h1>
        </div>

        {/* Global actions based on Tab currently viewing */}
        <div className="flex flex-wrap gap-2">
          {activeMenu === 'dashboard' && (
            <>
              <button 
                onClick={() => setIsAdjustmentModalOpen(true)}
                className="bg-gray-800 text-white rounded-lg text-xs font-bold px-3 py-2 flex items-center gap-1.5 hover:bg-black transition"
              >
                <Layers className="w-3.5 h-3.5" />
                Deduct/Restock
              </button>
              <button 
                onClick={() => setIsProductModalOpen(true)}
                className="bg-[#3b5a45] text-white rounded-lg text-xs font-bold px-3 py-2 flex items-center gap-1.5 hover:bg-[#2c4333] transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Product
              </button>
            </>
          )}

          {activeMenu === 'products' && (
            <button 
              onClick={() => setIsProductModalOpen(true)}
              className="bg-[#3b5a45] text-white rounded-lg text-xs font-bold px-3 py-2 flex items-center gap-1.5 hover:bg-[#2c4333] transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product Catalog
            </button>
          )}

          {activeMenu === 'coupons' && (
            <button 
              onClick={() => setIsCouponModalOpen(true)}
              className="bg-[#3b5a45] text-white rounded-lg text-xs font-bold px-3 py-2 flex items-center gap-1.5 hover:bg-[#2c4333] transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Issue New Coupon
            </button>
          )}

          {activeMenu === 'marketing' && (
            <button 
              onClick={() => setIsCampaignModalOpen(true)}
              className="bg-[#3b5a45] text-white rounded-lg text-xs font-bold px-3 py-2 flex items-center gap-1.5 hover:bg-[#2c4333] transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Schedule Campaign
            </button>
          )}
        </div>
      </div>

      {/* ==================== SCREEN 1: DASHBOARD OVERVIEW ==================== */}
      {activeMenu === 'dashboard' && (
        <div className="space-y-6">
          
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Total Revenue */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-5 shadow-xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Gross Sales Receipts</span>
                <span className="font-mono text-2xl font-bold text-gray-900">${grossRevenue.toFixed(2)}</span>
                <span className="text-[10px] text-emerald-600 block font-semibold">▲ +14.2% relative growth</span>
              </div>
              <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg">
                <BarChart3 className="w-5 h-5" />
              </div>
            </div>

            {/* Total Active orders */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-5 shadow-xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Underway Orders</span>
                <span className="font-mono text-2xl font-bold text-gray-900">{activeOrdersCount} Queue</span>
                <span className="text-[10px] text-amber-600 block font-semibold">{orders.filter(o => o.status === 'Pending').length} Pending Validation</span>
              </div>
              <div className="p-2.5 bg-[#F2ECE4] text-[#8C6D4F] rounded-lg">
                <ShoppingCart className="w-5 h-5" />
              </div>
            </div>

            {/* Low stock alerts */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-5 shadow-xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Low Stock Alert Count</span>
                <span className="font-mono text-2xl font-bold text-gray-900">{lowStockCount} Items</span>
                <span className="text-[10px] text-red-500 block font-bold">Threshold limit ≤ 10 units</span>
              </div>
              <div className="p-2.5 bg-red-50 text-red-600 rounded-lg">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>

            {/* Total customers CRM listings */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-5 shadow-xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Registered Profiles</span>
                <span className="font-mono text-2xl font-bold text-gray-900">{totalCustomers} Profiles</span>
                <span className="text-[10px] text-gray-500 block">Total synced across DB segments</span>
              </div>
              <div className="p-2.5 bg-[#FAF1EE] text-[#A66C56] rounded-lg">
                <Users className="w-5 h-5" />
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Elegant SVG Line chart block */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs lg:col-span-8 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-[#1E231E]">Sales Receipts & Gross Income Tracker</h3>
                <p className="text-[11px] text-gray-500">Live graphical data feed mapped monthly.</p>
              </div>

              {/* HANDCRAFTED High contrast dynamic SVG graph */}
              <div className="h-56 w-full flex items-end justify-between relative pt-8 px-4 border-b border-gray-100">
                {monthlyRevenueData.map((data, index) => {
                  const percentage = (data.amount / maxRevenueVal) * 100;
                  const barHeight = Math.max(10, Math.floor(percentage * 1.3)); // scalable factor
                  
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center group relative z-10">
                      
                      {/* Interactive Tooltip Card */}
                      <span className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-[#1E231E] text-white px-2 py-1 text-[9px] font-mono rounded-md shadow-md pointer-events-none transition-all duration-200">
                        ${data.amount.toFixed(0)}
                      </span>

                      {/* Animated Rounded Pillar */}
                      <div 
                        style={{ height: `${barHeight}px` }}
                        className="w-8 sm:w-12 bg-gradient-to-t from-[#2d4032] to-[#4c7555] rounded-t-lg group-hover:to-[#3b5a45] transition-all duration-300"
                      />

                      {/* Month Label */}
                      <span className="text-[10px] text-gray-400 font-bold uppercase mt-2 font-mono">{data.label}</span>
                    </div>
                  );
                })}

                {/* Vertical backdrop guidelines */}
                <div className="absolute inset-x-0 top-1/3 border-b border-dashed border-gray-100 pointer-events-none" />
                <div className="absolute inset-x-0 top-2/3 border-b border-dashed border-gray-100 pointer-events-none" />
              </div>

              <div className="flex justify-between text-[11px] text-[#596e5d] font-semibold pt-2">
                <span>Min: $8,400.00</span>
                <span>Peak Monthly Velocity: ${(maxRevenueVal).toLocaleString()} USD</span>
              </div>
            </div>

            {/* Low-Inventory alert ledger */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs lg:col-span-4 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-[#1E231E] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  Urgent Storage Limits
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 mb-4 leading-normal">Requires restock batch creation via the warehouse portal.</p>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-48 pr-1">
                {products
                  .filter(p => p.stock <= 10)
                  .map(p => (
                    <div key={p.id} className="p-2.5 bg-red-50 rounded-lg border border-red-100 flex items-center justify-between text-xs">
                      <div>
                        <h4 className="font-bold text-gray-900 leading-tight truncate max-w-[150px]">{p.name}</h4>
                        <span className="text-[9px] font-mono text-gray-500 uppercase">{p.sku}</span>
                      </div>
                      <span className="font-mono font-bold bg-red-200 text-red-800 px-2 py-0.5 rounded-full text-[10px]">
                        {p.stock} Left
                      </span>
                    </div>
                  ))}

                {products.filter(p => p.stock <= 10).length === 0 && (
                  <p className="text-xs text-gray-400 italic text-center pt-8">Capacity ledger limits are perfectly within green thresholds.</p>
                )}
              </div>

              <button 
                onClick={() => setIsAdjustmentModalOpen(true)}
                className="w-full bg-[#3b5a45] text-white rounded-lg py-2 mt-4 text-xs font-bold hover:bg-[#2c4031] transition"
              >
                Launch Inventory Adjuster
              </button>
            </div>

          </div>

          {/* Quick Actions Board */}
          <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs">
            <h3 className="font-serif text-sm font-bold text-gray-900 mb-4">Immediate Administrative Commands</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button 
                onClick={() => setIsProductModalOpen(true)}
                className="p-4 border border-[#DDDCD9] rounded-xl text-left hover:border-gray-800 transition shadow-xs group"
              >
                <Package className="w-5 h-5 text-[#3b5a45] mb-2" />
                <span className="block text-xs font-extrabold text-[#1E231E]">Register New Product SKU</span>
                <span className="text-[10px] text-gray-500 mt-1 block">Inserts a verified entry with direct custom specs into search catalog.</span>
              </button>

              <button 
                onClick={() => setIsCouponModalOpen(true)}
                className="p-4 border border-[#DDDCD9] rounded-xl text-left hover:border-gray-800 transition shadow-xs group"
              >
                <Tag className="w-5 h-5 text-[#3b5a45] mb-2" />
                <span className="block text-xs font-extrabold text-[#1E231E]">Issue Instant Promo Voucher</span>
                <span className="text-[10px] text-gray-500 mt-1 block">Specify percentage, subtotal thresholds and usage volume limits.</span>
              </button>

              <button 
                onClick={() => setIsAdjustmentModalOpen(true)}
                className="p-4 border border-[#DDDCD9] rounded-xl text-left hover:border-gray-800 transition shadow-xs group"
              >
                <Layers className="w-5 h-5 text-[#3b5a45] mb-2" />
                <span className="block text-xs font-extrabold text-[#1E231E]">Log Storage Adjustments</span>
                <span className="text-[10px] text-gray-500 mt-1 block">Record damaged stock, corrections, transfers, or restock batches.</span>
              </button>
            </div>
          </div>

        </div>
      )}


      {/* ==================== SCREEN 2: PRODUCT MANAGEMENT CRUD ==================== */}
      {activeMenu === 'products' && (
        <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs">
          
          {/* Filters shelf */}
          <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                placeholder="Search catalog products..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs py-2 pl-9 pr-4 bg-white border border-[#DDDCD9] rounded-lg"
              />
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs bg-white border border-[#DDDCD9] px-2.5 py-1.5 rounded-lg flex-1 sm:flex-initial"
              >
                <option value="All">All Categories</option>
                <option value="Cookware">Cookware</option>
                <option value="Drinkware">Drinkware</option>
                <option value="Appliances">Appliances</option>
                <option value="Storage">Storage</option>
              </select>
            </div>
          </div>

          {/* Catalog list table */}
          <div className="overflow-x-auto text-[#1E231E]">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                  <th className="p-4">SKU / Code</th>
                  <th className="p-4">Product Specs</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Standard Price</th>
                  <th className="p-4">Assigned Stock</th>
                  <th className="p-4">Badge</th>
                  <th className="p-4 text-center">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE9E4]">
                {products
                  .filter(p => {
                    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchStatus = statusFilter === 'All' || p.category.toLowerCase() === statusFilter.toLowerCase();
                    return matchSearch && matchStatus;
                  })
                  .map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition font-medium">
                      <td className="p-4 font-mono font-bold text-gray-600">{product.sku}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={product.images[0]} 
                            alt={product.name} 
                            className="w-8 h-8 object-cover rounded bg-gray-50"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="block font-bold text-gray-800">{product.name}</span>
                            <span className="text-[10px] text-gray-400 block">{product.brand}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-bold text-gray-500">{product.category}</td>
                      <td className="p-4 font-mono font-bold text-[#3b5a45]">${product.price.toFixed(2)}</td>
                      <td className="p-4 font-mono">
                        <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${product.stock <= 10 ? 'bg-red-100 text-red-700 font-extrabold' : 'bg-green-100 text-green-700'}`}>
                          {product.stock} Units
                        </span>
                      </td>
                      <td className="p-4 uppercase text-[10px] tracking-wide font-sans font-bold text-gray-500">
                        {product.badge || <span className="text-gray-300">-</span>}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => {
                              const proceed = window.confirm(`Permanently delete "${product.name}"?`);
                              if (proceed) deleteProduct(product.id);
                            }}
                            className="p-1 px-2.5 text-[10px] font-bold border border-red-200 text-red-600 rounded bg-red-50 hover:bg-red-100 transition"
                          >
                            Purge
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

        </div>
      )}


      {/* ==================== SCREEN 3: STOCK & INVENTORY MODULE ==================== */}
      {activeMenu === 'inventory' && (
        <div className="space-y-6">
          
          {/* Warehouse breakdown info boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: 'Depot-West Hub (Portland)', region: 'West Coast region', cap: '8,500 units capacity' },
              { name: 'Depot-East Hub (Boston)', region: 'East Coast regional dispatch', cap: '4,000 units capacity', alert: true },
              { name: 'Main HQ Logistics Depot', region: 'Global logistics flow', cap: 'Unlimited flow standard' }
            ].map((node, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#DDDCD9] p-5 shadow-xs">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-600">Active Warehouse Node</span>
                <h4 className="font-serif text-sm font-bold text-[#1E231E] mt-1">{node.name}</h4>
                <p className="text-[10px] text-gray-400">{node.region}</p>
                <span className="text-xs font-mono font-bold block mt-3 text-gray-600">{node.cap}</span>
              </div>
            ))}
          </div>

          {/* Adjustments listings */}
          <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs">
            <div className="p-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <div>
                <h3 className="font-serif text-sm font-bold text-gray-900">Synchronized Stock Ledger Adjustments</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Logs of audits, corrections, damage statements, and merchant shipments.</p>
              </div>
              <button 
                onClick={() => setIsAdjustmentModalOpen(true)}
                className="bg-[#3b5a45] text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#2c4031] transition"
              >
                Log Modification Audit
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                    <th className="p-4">Adjustment ID</th>
                    <th className="p-4">SKU / Item</th>
                    <th className="p-4">Adjustment Category</th>
                    <th className="p-4">Count Shift</th>
                    <th className="p-4">Warehouse Node</th>
                    <th className="p-4">Audit Memo</th>
                    <th className="p-4">Date / Operator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE9E4] font-medium">
                  {adjustments.map((adj) => (
                    <tr key={adj.id} className="hover:bg-gray-50 transition">
                      <td className="p-4 font-mono text-gray-500">#{adj.id.substring(4, 9)}</td>
                      <td className="p-4">
                        <span className="block font-bold text-gray-800">{adj.productName}</span>
                        <span className="text-[10px] font-mono text-gray-400 uppercase">{adj.sku}</span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase font-bold ${adj.adjustmentType === 'Restock' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                          {adj.adjustmentType}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold">
                        <span className={adj.quantityChange > 0 ? 'text-green-600' : 'text-red-600'}>
                          {adj.quantityChange > 0 ? `+${adj.quantityChange}` : adj.quantityChange}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600">{adj.warehouse}</td>
                      <td className="p-4 italic text-gray-500 max-w-[200px] truncate" title={adj.reason}>{adj.reason}</td>
                      <td className="p-4">
                        <span className="block text-gray-700">{adj.date}</span>
                        <span className="text-[10px] text-[#A5BBA5] block font-mono">{adj.operator}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}


      {/* ==================== SCREEN 4: ORDER MANAGEMENT QUEUE ==================== */}
      {activeMenu === 'orders' && (
        <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs text-[#1E231E]">
          
          {/* Header filter options */}
          <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                placeholder="Search by client name, email..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs py-2 pl-9 pr-4 bg-white border border-[#DDDCD9] rounded-lg"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs bg-white border border-[#DDDCD9] px-2.5 py-1.5 rounded-lg w-full sm:w-auto"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Processing">Processing</option>
              <option value="Packed">Packed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>

          {/* Orders queue list */}
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                  <th className="p-4">ID</th>
                  <th className="p-4">Buyer Profiles</th>
                  <th className="p-4">Items count</th>
                  <th className="p-4">Cargo Valuation</th>
                  <th className="p-4">Method details</th>
                  <th className="p-4">Work Status</th>
                  <th className="p-4 text-center">Process Command</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE9E4] font-medium">
                {orders
                  .filter((o) => {
                    const matchSearch = o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      o.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
                    return matchSearch && matchStatus;
                  })
                  .map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="p-4 font-mono font-bold text-gray-700">{order.id}</td>
                      <td className="p-4">
                        <div>
                          <span className="block font-bold text-gray-900">{order.customerName}</span>
                          <span className="text-[10px] font-mono text-gray-400 block">{order.customerEmail}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-500 font-bold">
                        {order.items.reduce((acc, i) => acc + i.quantity, 0)} Items
                      </td>
                      <td className="p-4 font-mono font-bold text-[#3b5a45]">${order.total.toFixed(2)}</td>
                      <td className="p-4">
                        <span className="block text-gray-800 text-[11px] font-bold">{order.paymentMethod}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 font-bold rounded-sm ${order.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700 animate-pulse'}`}>
                          ● {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center gap-1.5">
                          <button 
                            onClick={() => setViewingOrder(order)}
                            className="bg-gray-100 font-bold hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-[10px] transition"
                          >
                            Fulfill Statement
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

        </div>
      )}


      {/* ==================== SCREEN 5: CRM CUSTOMER PROFILES ==================== */}
      {activeMenu === 'customers' && (
        <div className="space-y-6">
          
          {/* Segment definitions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { segment: 'Eco-Activists', count: customers.filter(c => c.segment === 'Eco-Activists').length, color: 'bg-emerald-500' },
              { segment: 'VIP Customers', count: customers.filter(c => c.segment === 'VIP Customers').length, color: 'bg-indigo-500' },
              { segment: 'Brand New Buyers', count: customers.filter(c => c.segment === 'Brand New Buyers').length, color: 'bg-sky-500' },
              { segment: 'Dormant Accounts', count: customers.filter(c => c.segment === 'Dormant Accounts').length, color: 'bg-rose-500' }
            ].map((seg, i) => (
              <div key={i} className="bg-white p-4 border border-[#DDDCD9] rounded-xl shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">{seg.segment}</span>
                  <span className="font-mono text-xl font-bold text-gray-900 mt-1 block">{seg.count} Profiles</span>
                </div>
                <div className={`w-3.5 h-3.5 rounded-full ${seg.color}`} />
              </div>
            ))}
          </div>

          {/* CRM database Grid */}
          <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs text-[#1E231E]">
            
            <div className="p-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-gray-900">Administrative Client Cards</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Award dynamic loyalty balances, manage segments, and append administrative notes.</p>
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                    <th className="p-4">Profile Name</th>
                    <th className="p-4">Contact Phone</th>
                    <th className="p-4">Affiliated Segment</th>
                    <th className="p-4">Loyalty Balance</th>
                    <th className="p-4">Invoiced Total</th>
                    <th className="p-4">Joined Date</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE9E4] font-medium">
                  {customers.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-2.5">
                          <img 
                            src={c.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"} 
                            alt={c.name}
                            className="w-8 h-8 rounded-full object-cover bg-gray-50"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="block font-bold text-gray-800">{c.name}</span>
                            <span className="text-[10px] font-mono text-gray-400 block">{c.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-gray-600">{c.phone}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${c.segment === 'VIP Customers' ? 'bg-indigo-100 text-indigo-700' : c.segment === 'Eco-Activists' ? 'bg-emerald-100 text-emerald-700' : 'bg-sky-100 text-sky-700'}`}>
                          {c.segment}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-gray-500">{c.loyaltyPoints} Points</td>
                      <td className="p-4">
                        <span className="block font-bold text-gray-800">${c.totalSpent.toFixed(2)}</span>
                        <span className="text-[10px] text-gray-400 block font-mono">{c.totalOrders} Orders placed</span>
                      </td>
                      <td className="p-4 text-gray-500">{c.joinedDate}</td>
                      <td className="p-4">
                        <div className="flex justify-center">
                          <button 
                            onClick={() => {
                              setViewingCustomer(c);
                              setCrmNote(c.internalNotes || '');
                            }}
                            className="bg-gray-100 font-bold hover:bg-gray-200 text-gray-700 px-2 py-1 rounded text-[10px] transition"
                          >
                            Interact
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      )}


      {/* ==================== SCREEN 6: MARKETING HUB & SCHEDULER ==================== */}
      {activeMenu === 'marketing' && (
        <div className="space-y-6">
          
          {/* Scheduled marketing timelines */}
          <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs text-[#1E231E]">
            <div className="p-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-gray-900">Campaign Schedule Terminal</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Budget boundaries tracking sheets, CTR click metrics, and affiliated revenues generated.</p>
              </div>
              <button 
                onClick={() => setIsCampaignModalOpen(true)}
                className="bg-[#3b5a45] text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#2c4031] transition"
              >
                Schedule New Campaign
              </button>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                    <th className="p-4">Campaign Name</th>
                    <th className="p-4">Target Channel</th>
                    <th className="p-4">Working Status</th>
                    <th className="p-4">Est Budget</th>
                    <th className="p-4">Revenue Generated</th>
                    <th className="p-4">Engagement Index (CTR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE9E4] font-medium">
                  {campaigns.map((camp) => (
                    <tr key={camp.id} className="hover:bg-gray-50 transition">
                      <td className="p-4">
                        <span className="block font-bold text-gray-850">{camp.name}</span>
                        <span className="text-[10px] text-gray-400 block max-w-xs truncate" title={camp.description}>{camp.description}</span>
                      </td>
                      <td className="p-4 font-bold text-gray-500">{camp.channel}</td>
                      <td className="p-4">
                        <select
                          value={camp.status}
                          onChange={(e) => updateCampaignStatus(camp.id, e.target.value as any)}
                          className="bg-white border border-[#DDDCD9] text-[10px] p-1 rounded font-bold"
                        >
                          <option value="Draft">Draft</option>
                          <option value="Active">Active</option>
                          <option value="Paused">Paused</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                      <td className="p-4 font-mono font-bold text-gray-600">${camp.budget.toFixed(2)}</td>
                      <td className="p-4 font-mono font-bold text-emerald-700">${camp.revenueGenerated.toFixed(2)}</td>
                      <td className="p-4 font-mono font-bold">
                        <span className="text-gray-700">{camp.ctr}% CTR</span>
                        <span className="text-[10px] text-gray-400 block font-normal">{camp.leadsCount} unique clicks logged</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      )}


      {/* ==================== SCREEN 7: SPECIAL COUPONS MODULE ==================== */}
      {activeMenu === 'coupons' && (
        <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs text-[#1E231E]">
          
          <div className="p-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-sm font-bold text-gray-900">Armed Coupons & Special Vouchers</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Toggle live status, modify subtotals limit rules, and tracking general coupon exhausting values.</p>
            </div>
            <button 
              onClick={() => setIsCouponModalOpen(true)}
              className="bg-[#3b5a45] text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#2c4031] transition"
            >
              Issue Coupon Code
            </button>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                  <th className="p-4">Promo Code</th>
                  <th className="p-4">Discount Rate</th>
                  <th className="p-4">Min Spend Required</th>
                  <th className="p-4">Exhaustive Thresholds</th>
                  <th className="p-4">Active States</th>
                  <th className="p-4">Description Mem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE9E4] font-medium">
                {coupons.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition">
                    <td className="p-4">
                      <span className="font-mono font-bold text-gray-700 bg-gray-100 border border-gray-200 px-2.5 py-1 rounded">
                        {c.code}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-[#3b5a45]">
                      {c.discountType === 'Percentage' ? `${c.discountValue}% Off` : `$${c.discountValue} Off`}
                    </td>
                    <td className="p-4 font-mono font-bold text-gray-600">${c.minSubtotalRequired.toFixed(2)}</td>
                    <td className="p-4 font-mono text-gray-500">
                      <span>{c.usageCount} applied</span>
                      <span className="text-[10px] text-gray-400 block">Limit: {c.usageLimit} uses</span>
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => toggleCouponActive(c.id)}
                        className={`text-[10px] font-bold px-2 py-1 rounded transition flex items-center gap-1 ${c.isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}
                      >
                        {c.isActive ? '✓ LIVE ACTIVE' : '❌ DISABLED'}
                      </button>
                    </td>
                    <td className="p-4 text-gray-500 italic max-w-sm">{c.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}


      {/* ==================== SCREEN 8: ROLES & PRIVILEGES ACCESS MATRIX ==================== */}
      {activeMenu === 'permissions' && (
        <div className="space-y-6">
          
          {/* Access levels chart table */}
          <div className="bg-white rounded-xl border border-[#DDDCD9] overflow-hidden shadow-xs text-[#1E231E]">
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <h3 className="font-serif text-sm font-bold text-gray-900">Role-Based Access Control (RBAC) Entitlements</h3>
              <p className="text-[10px] text-gray-500 mt-1">Simulate role switching to audit menu restrictions and page level permissions.</p>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#DDDCD9] text-gray-400 uppercase text-[9px] tracking-wider font-bold">
                    <th className="p-4">Affiliated Group Role</th>
                    <th className="p-4">Overview Dashboard</th>
                    <th className="p-4">Inventories CRUD</th>
                    <th className="p-4">Order Fulfilling</th>
                    <th className="p-4">CRM Adjustments</th>
                    <th className="p-4">Coupon Toggles</th>
                    <th className="p-4 uppercase text-center">Interactive Switch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE9E4] font-medium text-gray-600">
                  {[
                    { role: 'Super Admin', dash: 'Read/Write', inv: 'Read/Write', ord: 'Read/Write', crm: 'Read/Write', cop: 'Read/Write' },
                    { role: 'Store Owner', dash: 'Read/Write', inv: 'Read/Write', ord: 'Read/Write', crm: 'Read/Write', cop: 'Read/Write' },
                    { role: 'Store Manager', dash: 'Read/Write', inv: 'Read/Write', ord: 'Read/Write', crm: 'Read/Write', cop: 'Read/Write' },
                    { role: 'Inventory Manager', dash: 'Read Only', inv: 'Read/Write', ord: 'Restricted', crm: 'Restricted', cop: 'Restricted' },
                    { role: 'Marketing Manager', dash: 'Read Only', inv: 'Restricted', ord: 'Restricted', crm: 'Restricted', cop: 'Read/Write' },
                    { role: 'Customer Support', dash: 'Restricted', inv: 'Restricted', ord: 'Read/Write', crm: 'Read/Write', cop: 'Restricted' },
                    { role: 'Finance Staff', dash: 'Read Only', inv: 'Restricted', ord: 'Read Only', crm: 'Restricted', cop: 'Restricted' }
                  ].map((row, i) => (
                    <tr key={i} className={`hover:bg-gray-50 transition ${currentRole === row.role ? 'bg-[#3b5a45]/5 font-bold text-gray-900' : ''}`}>
                      <td className="p-4 text-gray-900">{row.role}</td>
                      <td className="p-4">{row.dash}</td>
                      <td className="p-4">{row.inv}</td>
                      <td className="p-4">{row.ord}</td>
                      <td className="p-4">{row.crm}</td>
                      <td className="p-4">{row.cop}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => {
                            setRole(row.role as any);
                          }}
                          className={`text-[10px] font-bold px-3 py-1 rounded transition ${currentRole === row.role ? 'bg-[#3b5a45] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                        >
                          {currentRole === row.role ? 'Auditing' : 'Assume Mode'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      )}


      {/* ==================== SCREEN 9: STORE SETTINGS MODULE ==================== */}
      {activeMenu === 'settings' && (
        <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs max-w-2xl text-[#1E231E] space-y-6">
          <div className="border-b border-gray-100 pb-3 mb-4">
            <h3 className="font-serif text-sm font-bold text-gray-900">Core Ecosystem Defaults</h3>
            <p className="text-[10px] text-gray-500 mt-1">Configure global pricing units, logistic rates, and administrative regional dispatch centroids.</p>
          </div>

          <div className="space-y-4 text-xs font-semibold">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Affiliated Currency Display</label>
                <select className="w-full bg-white border border-[#DDDCD9] p-2.5 rounded-lg">
                  <option value="USD">USD ($) Standard</option>
                  <option value="EUR">EUR (€) Continental</option>
                  <option value="GBP">GBP (£) Sterling</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Taxes / Climatic Carbon Surcharge</label>
                <input type="text" className="w-full bg-white border border-[#DDDCD9] p-2 rounded-lg" defaultValue="8.0%" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Standard Free Delivery Cap</label>
                <input type="text" className="w-full bg-white border border-[#DDDCD9] p-2 rounded-lg" defaultValue="$100.00" />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Regional Central Warehouse Coord</label>
                <input type="text" className="w-full bg-white border border-[#DDDCD9] p-2 rounded-lg" defaultValue="Port-West depot Centroid A" />
              </div>
            </div>

            <p className="text-[10px] text-gray-400 italic">Settings saved automatically in local sandbox variables.</p>
          </div>

        </div>
      )}


      {/* ==================== MODALS IN CONSOLE ==================== */}

      {/* A. PRODUCT CREATOR MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] border border-[#DDDCD9] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center text-[#1E231E]">
              <h3 className="font-serif text-base font-bold">Register Product SKU</h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-gray-400 hover:text-black">X</button>
            </div>

            <form onSubmit={handleProductSubmit} className="p-6 space-y-4 text-xs font-semibold max-h-[500px] overflow-y-auto">
              
              <div>
                <label className="block text-gray-500 uppercase mb-1">Product Title</label>
                <input 
                  type="text" 
                  value={prodForm.name}
                  onChange={(e) => setProdForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  placeholder="e.g. EcoSip Casserole Casing"
                />
                {prodFormErrors.name && <p className="text-red-500 text-[10px] mt-1">{prodFormErrors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 uppercase mb-1">SKU Code</label>
                  <input 
                    type="text" 
                    value={prodForm.sku}
                    onChange={(e) => setProdForm(prev => ({ ...prev, sku: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                    placeholder="HD-X-COOK"
                  />
                  {prodFormErrors.sku && <p className="text-red-500 text-[10px] mt-1">{prodFormErrors.sku}</p>}
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Category</label>
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  >
                    <option value="Cookware">Cookware</option>
                    <option value="Drinkware">Drinkware</option>
                    <option value="Appliances">Appliances</option>
                    <option value="Storage">Storage</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Standard Cost</label>
                  <input 
                    type="text" 
                    value={prodForm.price}
                    onChange={(e) => setProdForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                    placeholder="24.95"
                  />
                  {prodFormErrors.price && <p className="text-red-500 text-[10px] mt-1">{prodFormErrors.price}</p>}
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Sale Discount Price (Opt)</label>
                  <input 
                    type="text" 
                    value={prodForm.salePrice}
                    onChange={(e) => setProdForm(prev => ({ ...prev, salePrice: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                    placeholder="19.00"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Assigned Stock</label>
                  <input 
                    type="text" 
                    value={prodForm.stock}
                    onChange={(e) => setProdForm(prev => ({ ...prev, stock: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                    placeholder="100"
                  />
                  {prodFormErrors.stock && <p className="text-red-500 text-[10px] mt-1">{prodFormErrors.stock}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-500 uppercase mb-1">Brief Description</label>
                <textarea 
                  value={prodForm.description}
                  onChange={(e) => setProdForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  rows={2}
                  placeholder="Double laminated sustainable wooden material..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#3b5a45] text-white py-2.5 rounded hover:bg-[#2c4031] font-bold text-center"
              >
                Insert Verified Entry
              </button>

            </form>
          </div>
        </div>
      )}

      {/* B. MANUAL ADJUSTMENT MODAL */}
      {isAdjustmentModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] border border-[#DDDCD9] rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center text-[#1E231E]">
              <h3 className="font-serif text-base font-bold">Write Stock Modification Audit</h3>
              <button onClick={() => setIsAdjustmentModalOpen(false)} className="text-gray-400 hover:text-black">X</button>
            </div>

            <form onSubmit={handleAdjustmentSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-gray-500 uppercase mb-1">Select Target SKU Catalog Entry</label>
                <select
                  value={adjForm.productId}
                  onChange={(e) => setAdjForm(prev => ({ ...prev, productId: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  required
                >
                  <option value="">-- Choose Option --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Count Shift (pos/neg)</label>
                  <input 
                    type="number" 
                    value={adjForm.quantityChange}
                    onChange={(e) => setAdjForm(prev => ({ ...prev, quantityChange: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                    placeholder="e.g. 50 or -15"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Log Category</label>
                  <select
                    value={adjForm.adjustmentType}
                    onChange={(e) => setAdjForm(prev => ({ ...prev, adjustmentType: e.target.value as any }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  >
                    <option value="Restock">Restock</option>
                    <option value="Damage">Damage</option>
                    <option value="Theft">Theft</option>
                    <option value="Correction">Correction</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 uppercase mb-1">Warehouse Node Target</label>
                <select
                  value={adjForm.warehouse}
                  onChange={(e) => setAdjForm(prev => ({ ...prev, warehouse: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                >
                  <option value="Main Hub Depot">Main Hub Depot</option>
                  <option value="West Coast Logistics">West Coast Logistics</option>
                  <option value="Depot East Hub">Depot East Hub</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-500 uppercase mb-1">Reasoning / Audit memo</label>
                <input 
                  type="text" 
                  value={adjForm.reason}
                  onChange={(e) => setAdjForm(prev => ({ ...prev, reason: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  placeholder="e.g. defect silicon seals detected on batch..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#3b5a45] text-white py-2 rounded hover:bg-[#2c4031] font-bold text-center"
              >
                Log Modification Audit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* C. INVOICE / ORDER FULFILLMENT DIALOG */}
      {viewingOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] border border-[#DDDCD9] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden text-[#1E231E]">
            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-serif text-base font-bold">Billing Invoice & Fulfillment Statement</h3>
              <button onClick={() => setViewingOrder(null)} className="text-gray-400 hover:text-black">X</button>
            </div>

            <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto">
              
              {/* Receipt metadata */}
              <div className="flex justify-between text-xs pb-4 border-b border-gray-200">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">Dispatch Centroid</span>
                  <p className="font-serif font-bold text-[#3b5a45] text-sm">Homedine Kitchenware Corp</p>
                  <p>140 Depot Hub Transit Road, S-A1</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">Order Statement ID</span>
                  <p className="font-mono font-bold text-gray-800 text-sm">{viewingOrder.id}</p>
                  <p>Date: {new Date(viewingOrder.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <h4 className="font-bold text-gray-400 uppercase text-[10px] mb-1">Billing / Recipient coordinates:</h4>
                  <p className="font-bold text-gray-800">{viewingOrder.shippingAddress.fullName}</p>
                  <p>{viewingOrder.shippingAddress.street}</p>
                  <p>{viewingOrder.shippingAddress.city}, {viewingOrder.shippingAddress.postalCode}</p>
                  <p>Contact: {viewingOrder.shippingAddress.phone}</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-400 uppercase text-[10px] mb-1">Payment / Logistics metadata:</h4>
                  <p>Payment Mode: <strong className="font-bold">{viewingOrder.paymentMethod}</strong></p>
                  <p>Settlement: <span className="font-bold text-emerald-700">{viewingOrder.paymentStatus}</span></p>
                  <p>Delivery: <strong className="font-bold">{viewingOrder.status}</strong></p>
                </div>
              </div>

              {/* Items summary */}
              <div className="pt-4 border-t border-gray-100">
                <h4 className="font-bold text-gray-400 uppercase text-[10px] mb-2.5">Itemized cargo details:</h4>
                <div className="space-y-2.5 text-xs">
                  {viewingOrder.items.map((item: any, id: number) => (
                    <div key={id} className="flex justify-between items-center bg-white p-2 border border-gray-100 rounded">
                      <div>
                        <span className="font-bold text-gray-800 block">{item.product.name}</span>
                        <span className="text-[10px] text-gray-400 block">SKU: {item.product.sku} · Selected Color: {item.selectedColor}</span>
                      </div>
                      <span className="font-semibold text-gray-650">Qty: {item.quantity} · ${(item.product.salePrice || item.product.price).toFixed(2)} ea</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals & Notes */}
              <div className="pt-4 border-t border-gray-100 flex flex-col md:flex-row justify-between gap-4 text-xs">
                <div className="flex-1 bg-gray-50 p-2.5 rounded text-gray-500">
                  <p className="font-bold text-gray-700">Client Guidelines:</p>
                  <p className="italic">"{viewingOrder.customerNotes || 'No delivery guidelines appended.'}"</p>
                </div>
                <div className="w-56 space-y-1 text-right text-gray-500 font-semibold pt-1">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-gray-800">${viewingOrder.subtotal.toFixed(2)}</span>
                  </div>
                  {viewingOrder.discount > 0 && (
                    <div className="flex justify-between text-green-600 font-bold">
                      <span>Discount</span>
                      <span>-${viewingOrder.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping Surcharges</span>
                    <span className="text-gray-800">{viewingOrder.shippingFee === 0 ? 'FREE' : `$${viewingOrder.shippingFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>State Sales Tax</span>
                    <span className="text-gray-800">${viewingOrder.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-950 pt-2 border-t border-dashed border-gray-300">
                    <span>Total Invoiced</span>
                    <span className="font-mono text-[#3b5a45] text-base font-bold">${viewingOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Status workflow dispatcher */}
              <div className="pt-4 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 uppercase text-[10px] mb-2">Transit Queue Operations Console</h4>
                <div className="flex flex-wrap gap-2.5">
                  {(['Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        updateOrderStatus(viewingOrder.id, st);
                        const matchOrder = orders.find(o => o.id === viewingOrder.id);
                        if (matchOrder) setViewingOrder({ ...matchOrder, status: st });
                      }}
                      className={`text-[10px] px-3 py-1.5 rounded transition ${viewingOrder.status === st ? 'bg-[#3b5a45] text-white shadow font-bold' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
                    >
                      Mark {st}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* D. CRM CLIENT LEDGER CARD DIALOG */}
      {viewingCustomer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] border border-[#DDDCD9] rounded-xl shadow-2xl w-full max-w-md overflow-hidden text-[#1E231E]">
            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-serif text-base font-bold">Client CRM Ledger</h3>
              <button onClick={() => setViewingCustomer(null)} className="text-gray-400 hover:text-black">X</button>
            </div>

            <div className="p-6 space-y-4 text-xs font-semibold">
              <div className="flex gap-3 items-center">
                <img 
                  src={viewingCustomer.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"} 
                  alt={viewingCustomer.name} 
                  className="w-12 h-12 object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{viewingCustomer.name}</h4>
                  <span className="text-[10px] text-gray-400 block font-mono">{viewingCustomer.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Segment Affiliation</span>
                  <span className="font-bold text-gray-700 mt-0.5 inline-block">{viewingCustomer.segment}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 tracking-widest block font-bold">Loyalty points accrued</span>
                  <span className="font-mono text-emerald-700 block font-bold">{viewingCustomer.loyaltyPoints} Points</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 tracking-widest block font-bold">Joined dates</span>
                  <span className="text-gray-600 block mt-0.5">{viewingCustomer.joinedDate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 tracking-widest block font-bold">Cumulative Receipts</span>
                  <span className="font-mono text-gray-800 block font-bold">${viewingCustomer.totalSpent.toFixed(2)} ({viewingCustomer.totalOrders} Orders)</span>
                </div>
              </div>

              {/* Internal notes edit */}
              <div className="pt-3 border-t border-gray-100 space-y-2">
                <label className="block text-gray-400 uppercase text-[10px]">Administrative Audit Notes:</label>
                <textarea
                  value={crmNote}
                  onChange={(e) => setCrmNote(e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2 border border-gray-300 rounded bg-white"
                  placeholder="Record packaging specifications, segment transitions, or call logs..."
                />
                <button
                  type="button"
                  onClick={() => handleUpdateCrmNotes(viewingCustomer.id)}
                  className="w-full bg-[#3b5a45] text-white py-2 rounded text-xs hover:bg-[#2e4737] transition font-bold"
                >
                  Persist CRM Notes on Card
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* E. COUPON CREATION DIALOG */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] border border-[#DDDCD9] rounded-xl shadow-2xl w-full max-w-sm">
            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center text-[#1E231E]">
              <h3 className="font-serif text-base font-bold">Log Special Promo Coupon</h3>
              <button onClick={() => setIsCouponModalOpen(false)} className="text-gray-400 hover:text-black">X</button>
            </div>

            <form onSubmit={handleCouponSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-gray-500 uppercase mb-1">Coupon Promo Code</label>
                <input 
                  type="text" 
                  value={couponForm.code}
                  onChange={(e) => setCouponForm(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded uppercase font-mono tracking-wider"
                  placeholder="SPRING20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Discount Type</label>
                  <select
                    value={couponForm.discountType}
                    onChange={(e) => setCouponForm(prev => ({ ...prev, discountType: e.target.value as any }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  >
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed Amount">Fixed Amount ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Promo Value</label>
                  <input 
                    type="number" 
                    value={couponForm.discountValue}
                    onChange={(e) => setCouponForm(prev => ({ ...prev, discountValue: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded font-mono"
                    placeholder="20"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Min Spend Required</label>
                  <input 
                    type="number" 
                    value={couponForm.minSubtotalRequired}
                    onChange={(e) => setCouponForm(prev => ({ ...prev, minSubtotalRequired: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded font-mono"
                    placeholder="50"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Usage Limit</label>
                  <input 
                    type="number" 
                    value={couponForm.usageLimit}
                    onChange={(e) => setCouponForm(prev => ({ ...prev, usageLimit: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded font-mono"
                    placeholder="100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-500 uppercase mb-1">Memo Memo / Descriptors</label>
                <input 
                  type="text" 
                  value={couponForm.description}
                  onChange={(e) => setCouponForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  placeholder="Save 20% off with purchase limit..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#3b5a45] text-white py-2 rounded hover:bg-[#2c4031] font-bold text-center"
              >
                Log Special Voucher
              </button>
            </form>
          </div>
        </div>
      )}

      {/* F. CAMPAIGN CREATION DIALOG */}
      {isCampaignModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF9F6] border border-[#DDDCD9] rounded-xl shadow-2xl w-full max-w-sm">
            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center text-[#1E231E]">
              <h3 className="font-serif text-base font-bold">Schedule Marketing Outreach</h3>
              <button onClick={() => setIsCampaignModalOpen(false)} className="text-gray-400 hover:text-black">X</button>
            </div>

            <form onSubmit={handleCampaignSubmit} className="p-6 space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-gray-500 uppercase mb-1">Campaign Outreach Title</label>
                <input 
                  type="text" 
                  value={campaignForm.name}
                  onChange={(e) => setCampaignForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  placeholder="e.g. Earth Day Social Promo"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Outreach Channel</label>
                  <select
                    value={campaignForm.channel}
                    onChange={(e) => setCampaignForm(prev => ({ ...prev, channel: e.target.value as any }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  >
                    <option value="Social">Social Media</option>
                    <option value="Email">Email Blast</option>
                    <option value="Web Banner">Web Banner Ads</option>
                    <option value="Influencer collab">Influencer Collab</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-500 uppercase mb-1">Est Cash Budget</label>
                  <input 
                    type="number" 
                    value={campaignForm.budget}
                    onChange={(e) => setCampaignForm(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full bg-white border border-[#DDDCD9] p-2 rounded font-mono"
                    placeholder="1200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-500 uppercase mb-1">Short descriptor</label>
                <input 
                  type="text" 
                  value={campaignForm.description}
                  onChange={(e) => setCampaignForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-white border border-[#DDDCD9] p-2 rounded"
                  placeholder="Placement targeting eco plastic-free swaps..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#3b5a45] text-white py-2 rounded hover:bg-[#2c4031] font-bold text-center"
              >
                Schedule Campaign Outreach
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
