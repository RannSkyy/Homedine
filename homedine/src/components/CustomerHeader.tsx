import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { ShoppingBag, Search, User, Heart, X, Trash2, Check, Sparkles, LogIn, Key, ShieldCheck } from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activeTab: string;
}

export const CustomerHeader: React.FC<HeaderProps> = ({ onNavigate, activeTab }) => {
  const { 
    cart, 
    products,
    wishlist, 
    toggleWishlist, 
    addToCart,
    removeFromCart, 
    updateCartQuantity, 
    currentRole, 
    setRole, 
    coupons,
    searchTerm, 
    setSearchTerm,
    triggerToast 
  } = useApp();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  
  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number; type: string } | null>(null);

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.salePrice || item.product.price) * item.quantity, 0);

  // Apply Coupon Logic
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const code = couponCode.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code && c.isActive);

    if (!found) {
      triggerToast('Invalid Coupon', 'That coupon code does not exist or has expired.', 'warning');
      return;
    }

    if (cartSubtotal < found.minSubtotalRequired) {
      triggerToast('Subtotal Insufficient', `This coupon requires a minimum subtotal of $${found.minSubtotalRequired}.`, 'warning');
      return;
    }

    let discountAmount = 0;
    if (found.discountType === 'Percentage') {
      discountAmount = -(cartSubtotal * (found.discountValue / 100));
    } else {
      discountAmount = -found.discountValue;
    }

    setAppliedCoupon({
      code: found.code,
      discount: Number(discountAmount.toFixed(2)),
      type: found.discountType
    });
    triggerToast('Coupon Applied!', `Saved $${Math.abs(discountAmount).toFixed(2)} off your purchase.`, 'success');
    setCouponCode('');
  };

  const finalDiscount = appliedCoupon ? appliedCoupon.discount : 0;
  const shippingFee = cartSubtotal > 100 || cartSubtotal === 0 ? 0 : 7.95;
  const taxAmount = Number(((cartSubtotal + finalDiscount) * 0.08).toFixed(2));
  const cartTotal = Number(Math.max(0, cartSubtotal + finalDiscount + shippingFee + taxAmount).toFixed(2));

  // Switch role and notify
  const handleRoleChange = (role: UserRole) => {
    setRole(role);
    setIsRoleOpen(false);
    if (role !== 'Customer') {
      onNavigate('admin'); // Automatically boot to admin screen on role change
    } else {
      onNavigate('home');
    }
  };

  const rolesList: UserRole[] = [
    'Customer',
    'Super Admin',
    'Store Owner',
    'Store Manager',
    'Inventory Manager',
    'Marketing Manager',
    'Customer Support',
    'Finance Staff'
  ];

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      triggerToast('Cart is Empty', 'Please add some products to checkout.', 'warning');
      return;
    }
    setIsCartOpen(false);
    onNavigate('checkout');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF9F6] border-b border-[#E1DEE0] shadow-xs px-4 md:px-8 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Main Logo & Navigation menu */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => { onNavigate('home'); setSearchTerm(''); }} 
              className="font-serif text-2xl font-bold text-[#1E231E] tracking-tight hover:opacity-85 transition-all outline-none"
            >
              Homedine
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#596e5d]">
              <button 
                onClick={() => { onNavigate('home'); setSearchTerm(''); }}
                className={`transition-colors py-1 hover:text-[#1E231E] relative ${activeTab === 'home' ? 'text-[#1E231E] font-semibold border-b-2 border-[#3b5a45]' : ''}`}
              >
                Shop
              </button>
              <button 
                onClick={() => { onNavigate('home'); setSearchTerm('kettle'); }}
                className={`transition-colors py-1 hover:text-[#1E231E] relative ${searchTerm.toLowerCase() === 'kettle' ? 'text-[#1E231E] font-semibold border-b-2 border-[#3b5a45]' : ''}`}
              >
                Bestsellers
              </button>
              <button 
                onClick={() => onNavigate('gallery')}
                className={`transition-colors py-1 hover:text-[#1E231E] relative ${activeTab === 'gallery' ? 'text-[#1E231E] font-semibold border-b-2 border-[#3b5a45]' : ''}`}
              >
                Gallery
              </button>
              <button 
                onClick={() => onNavigate('about')}
                className={`transition-colors py-1 hover:text-[#1E231E] relative ${activeTab === 'about' ? 'text-[#1E231E] font-semibold border-b-2 border-[#3b5a45]' : ''}`}
              >
                About
              </button>
            </nav>
          </div>

          {/* Search box matching original design */}
          <div className="flex-1 max-w-md relative mx-2">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text" 
              placeholder="Search Product..." 
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (activeTab !== 'home') onNavigate('home');
              }}
              className="w-full bg-white text-[#1E231E] border border-[#DDDCD9] text-sm rounded-full py-2 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-[#3b5a45] focus:border-[#3b5a45] transition-all placeholder:text-gray-400"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-[#1E231E]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* User icons & Right action bar */}
          <div className="flex items-center gap-3">
            
            {/* Quick transition to Admin shortcut if role is Admin */}
            {currentRole !== 'Customer' && (
              <button 
                onClick={() => onNavigate('admin')}
                className="text-xs hidden sm:flex items-center gap-1 bg-[#3b5a45] text-white px-3 py-1.5 rounded-full font-medium hover:bg-[#2c4333] transition"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Panel
              </button>
            )}

            {/* Wishlist Icon */}
            <button 
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 cursor-pointer hover:bg-white/60 rounded-full transition relative text-gray-700 hover:text-red-500"
              title="View Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>

            {/* Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 cursor-pointer hover:bg-white/60 rounded-full transition relative text-gray-700 hover:text-[#3b5a45]"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#3b5a45] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cartTotalItems}
                </span>
              )}
            </button>

            {/* User Profile & Role Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsRoleOpen(!isRoleOpen)}
                className={`p-1.5 cursor-pointer flex items-center gap-1 text-sm font-medium text-gray-700 hover:bg-white/80 rounded-full border border-transparent transition-all ${isRoleOpen ? 'bg-white border-[#DDDCD9]' : ''}`}
                title="Identify Role"
              >
                <div className="w-7 h-7 bg-[#dfdcd7] text-[#1E231E] rounded-full flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                  {currentRole.substring(0, 2)}
                </div>
                <span className="hidden md:inline mr-1 text-xs text-[#596e5d]">{currentRole}</span>
              </button>

              {/* Role Dropdown */}
              {isRoleOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-[#DDDCD9] rounded-xl shadow-xl z-50 overflow-hidden text-[#1E231E]">
                  <div className="p-3 bg-[#FAF9F6] border-b border-[#DDDCD9]">
                    <span className="text-xs block uppercase tracking-wider text-gray-400 font-bold">Workspace Role Simulator</span>
                    <span className="text-sm font-semibold block mt-0.5 text-[#3b5a45]">Interactive RBAC Matrix</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto py-1">
                    {rolesList.map((role) => (
                      <button
                        key={role}
                        onClick={() => handleRoleChange(role)}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors flex items-center justify-between hover:bg-[#F3F4ED] ${currentRole === role ? 'bg-[#FAF9F6] text-[#3b5a45] font-semibold' : 'text-gray-600'}`}
                      >
                        <span className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${role === 'Customer' ? 'bg-blue-400' : 'bg-green-500'}`} />
                          {role}
                        </span>
                        {currentRole === role && <Check className="w-3.5 h-3.5 text-[#3b5a45]" />}
                      </button>
                    ))}
                  </div>
                  <div className="p-2 border-t border-[#DDDCD9] bg-gray-50 flex flex-col gap-1.5 text-[10px] text-gray-500">
                    <p className="leading-tight">Changing options instantly alters sidebar operations layout & functional permissions.</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Slide-out Wishlist drawer */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setIsWishlistOpen(false)} />
          <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
            <div className="w-screen max-w-md bg-[#FAF9F6] shadow-2xl flex flex-col">
              <div className="p-5 border-b border-gray-200 bg-white flex items-center justify-between">
                <h3 className="text-lg font-serif font-bold text-[#1E231E] flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  Your Protected Wishlist ({wishlist.length})
                </h3>
                <button onClick={() => setIsWishlistOpen(false)} className="p-1 hover:bg-gray-100 rounded-full transition">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#596e5d]">
                    <div className="w-16 h-16 bg-[#F3F4ED] rounded-full flex items-center justify-center mb-3">
                      <Heart className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="font-serif text-lg font-semibold text-[#1E231E]">Wishlist is unpopulated</p>
                    <p className="text-xs max-w-xs mt-1">Tap the heart badge on any planet-friendly kitchen staple to save them safely here.</p>
                  </div>
                ) : (
                  products
                    .filter((p) => wishlist.includes(p.id))
                    .map((item) => (
                      <div key={item.id} className="bg-white p-3 rounded-lg border border-gray-200 flex gap-3 shadow-xs">
                        <img 
                          src={item.images[0]} 
                          alt={item.name} 
                          className="w-16 h-16 object-cover rounded-md bg-gray-50"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-[#1E231E] truncate">{item.name}</h4>
                          <span className="text-[10px] bg-[#F1F3ED] text-[#3b5a45] px-1.5 py-0.5 rounded-full font-medium inline-block mt-0.5">{item.category}</span>
                          <div className="text-sm font-semibold text-[#3b5a45] mt-1">
                            ${(item.salePrice || item.price).toFixed(2)}
                          </div>
                        </div>
                        <div className="flex flex-col justify-between items-end">
                          <button 
                            onClick={() => toggleWishlist(item.id)}
                            className="p-1 text-gray-400 hover:text-red-500 rounded-full transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              addToCart(item, 1);
                              toggleWishlist(item.id);
                            }}
                            className="text-[10px] bg-[#3b5a45] text-white px-2 py-1 rounded-sm hover:bg-[#2e4737] transition font-bold"
                          >
                            + Cart
                          </button>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-out Cart drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
            <div className="w-screen max-w-md bg-[#FAF9F6] shadow-2xl flex flex-col">
              
              {/* Header */}
              <div className="p-5 border-b border-gray-200 bg-white flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#1E231E] flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#3b5a45]" />
                    Shopping Bag
                  </h3>
                  <span className="text-xs text-gray-500 font-medium">{cartTotalItems} items loaded</span>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-1 hover:bg-gray-100 rounded-full transition">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#596e5d]">
                    <div className="w-16 h-16 bg-[#F3F4ED] rounded-full flex items-center justify-center mb-3">
                      <ShoppingBag className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="font-serif text-lg font-semibold text-[#1E231E]">Your store cart is vacant</p>
                    <p className="text-xs max-w-xs mt-1">Browse our handpicked collections and fill your setup with sustainable cooking tools.</p>
                  </div>
                ) : (
                  cart.map((item, index) => {
                    const price = item.product.salePrice || item.product.price;
                    return (
                      <div 
                        key={`${item.product.id}-${item.selectedColor}-${index}`} 
                        className="bg-white p-3 rounded-lg border border-gray-200 flex gap-3 shadow-xs"
                      >
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          className="w-16 h-16 object-cover rounded-md bg-gray-50 flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-[#1E231E] truncate">{item.product.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[9px] uppercase font-bold text-gray-400">Color:</span>
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-gray-300 inline-block"
                              style={{ backgroundColor: item.selectedColor }}
                              title={item.selectedColor}
                            />
                          </div>

                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center border border-gray-200 rounded-md">
                              <button 
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                                className="px-2 py-0.5 hover:bg-gray-100 text-xs font-bold"
                              >
                                -
                              </button>
                              <span className="px-2 text-xs font-bold text-[#1E231E]">{item.quantity}</span>
                              <button 
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                                className="px-2 py-0.5 hover:bg-gray-100 text-xs font-bold"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-xs font-medium text-gray-400">x ${price.toFixed(2)}</span>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between items-end">
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                            className="p-1 text-gray-400 hover:text-red-500 rounded-full transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <span className="text-xs font-bold text-[#3b5a45]">${(price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Calculations */}
              {cart.length > 0 && (
                <div className="p-4 border-t border-gray-200 bg-white">
                  
                  {/* Coupon Codes Field */}
                  <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-4">
                    <input 
                      type="text" 
                      placeholder="Try coupon code ECO20" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 border border-[#DDDCD9] rounded-md uppercase placeholder:normal-case font-mono focus:outline-none focus:ring-1 focus:ring-[#3b5a45]"
                    />
                    <button 
                      type="submit"
                      className="px-3 bg-gray-800 text-white rounded-md text-xs hover:bg-black transition font-bold"
                    >
                      Apply
                    </button>
                  </form>

                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-xs bg-green-50 text-green-700 p-2 rounded-md mb-3 font-medium">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Code Applied: {appliedCoupon.code}
                      </span>
                      <button 
                        onClick={() => setAppliedCoupon(null)}
                        className="text-red-500 text-[10px] font-bold uppercase hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  <div className="space-y-1.5 text-xs text-gray-600 pb-3 border-b border-gray-100">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-gray-800">${cartSubtotal.toFixed(2)}</span>
                    </div>
                    {finalDiscount < 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Campaign Discount</span>
                        <span className="font-bold">-${Math.abs(finalDiscount).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Carbon-Neutral Delivery</span>
                      {shippingFee === 0 ? (
                        <span className="text-green-600 font-bold">FREE</span>
                      ) : (
                        <span className="font-semibold text-gray-800">${shippingFee.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="flex justify-between">
                      <span>8% Sales Tax</span>
                      <span className="font-semibold text-gray-800">${taxAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-3">
                    <span className="text-sm font-serif font-bold text-[#1E231E]">Estimated Premium Balance</span>
                    <span className="text-lg font-bold text-[#3b5a45] font-mono">${cartTotal.toFixed(2)}</span>
                  </div>

                  <button 
                    onClick={handleCheckoutClick}
                    className="w-full bg-[#3b5a45] text-white py-3 rounded-lg font-bold text-sm tracking-wide text-center hover:bg-[#2e4737] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    Enter Checkout Terminal
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
};
