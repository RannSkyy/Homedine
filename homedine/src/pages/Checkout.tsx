import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { CreditCard, Truck, ShieldCheck, ShoppingCart, Lock, ArrowLeft, RefreshCw, Layers } from 'lucide-react';

interface CheckoutProps {
  onNavigate: (page: string) => void;
  onOrderCompleted: (orderId: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate, onOrderCompleted }) => {
  const { cart, coupons, createOrder, triggerToast } = useApp();

  // Basic Address State
  const [formData, setFormData] = useState({
    fullName: 'Jane Cooper',
    email: 'jane.cooper@ecohealth.net',
    street: '1428 Maple Road, Apt 4B',
    city: 'Portland',
    postalCode: '97201',
    country: 'USA',
    phone: '503-424-9912',
    customerNotes: 'Please wrap carefully in recycled honeycomb paper.'
  });

  // Payment Options
  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'Bank Transfer' | 'E-Wallet' | 'Cash on Delivery'>('Credit Card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  const [shippingMethod, setShippingMethod] = useState<'Standard' | 'Expedited'>('Standard');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');

  // Coupon applied state
  const [couponCode, setCouponCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<{ code: string; value: number; type: 'Percentage' | 'Fixed Amount' } | null>(null);

  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.salePrice || item.product.price) * item.quantity, 0);

  // Apply Coupon
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const found = coupons.find((c) => c.code === couponCode.trim().toUpperCase() && c.isActive);
    if (!found) {
      triggerToast('Invalid code', 'That coupon code does not exist or has expired.', 'warning');
      return;
    }
    if (cartSubtotal < found.minSubtotalRequired) {
      triggerToast('Limits not met', `Requires minimum subtotal of $${found.minSubtotalRequired}`, 'warning');
      return;
    }

    setActiveCoupon({
      code: found.code,
      value: found.discountValue,
      type: found.discountType
    });
    triggerToast('Discount Code Armed!', `${found.discountType === 'Percentage' ? `${found.discountValue}%` : `$${found.discountValue}`} deducted from total list price.`, 'success');
  };

  const calculateDiscount = () => {
    if (!activeCoupon) return 0;
    if (activeCoupon.type === 'Percentage') {
      return Number((cartSubtotal * (activeCoupon.value / 100)).toFixed(2));
    }
    return activeCoupon.value;
  };

  const discountAmount = calculateDiscount();
  const shippingFee = shippingMethod === 'Standard' 
    ? (cartSubtotal - discountAmount > 100 ? 0 : 5.95) 
    : 14.95;
  const taxAmount = Number(((cartSubtotal - discountAmount) * 0.08).toFixed(2));
  const finalTotal = Number(Math.max(0, cartSubtotal - discountAmount + shippingFee + taxAmount).toFixed(2));

  // Dynamic card formatting
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 16);
    const matches = val.match(/.{1,4}/g);
    const formatted = matches ? matches.join(' ') : '';
    setCardDetails(prev => ({ ...prev, number: formatted }));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) {
      val = `${val.substring(0, 2)}/${val.substring(2)}`;
    }
    setCardDetails(prev => ({ ...prev, expiry: val }));
  };

  const valForm = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.includes('@')) errs.email = 'Enter a valid email address';
    if (!formData.street.trim()) errs.street = 'Street address is required';
    if (!formData.city.trim()) errs.city = 'City location is required';
    if (!formData.postalCode.trim()) errs.postalCode = 'Postal code is required';
    if (!formData.phone.trim()) errs.phone = 'Contact number is required';

    if (paymentMethod === 'Credit Card') {
      if (cardDetails.number.replace(/\s/g, '').length < 16) errs.cardNo = 'Enter valid 16-digit card';
      if (!cardDetails.expiry.includes('/')) errs.cardExp = 'Expiry in MM/YY required';
      if (cardDetails.cvv.length < 3) errs.cardCvv = 'CVV must be 3 digits';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit flow with dynamic visual progress states
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valForm()) {
      triggerToast('Validation Error', 'Please check the highlighting details on your billing form.', 'warning');
      return;
    }

    setIsProcessing(true);
    setProcessingStep('Locating matching regional inventory warehouses...');

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    await delay(1200);
    setProcessingStep('Simulating carbon safety offset reserves...');
    await delay(1000);
    setProcessingStep('Verifying address coordinates with DHL Green Fleet...');
    await delay(1200);
    setProcessingStep('Securing payment gateway ledger token...');
    await delay(1000);

    // Save order through context state
    const orderObj = createOrder({
      customerId: 'cust-visitor',
      customerName: formData.fullName,
      customerEmail: formData.email,
      items: cart,
      subtotal: cartSubtotal,
      discount: discountAmount,
      shippingFee,
      tax: taxAmount,
      total: finalTotal,
      status: 'Pending',
      shippingAddress: {
        fullName: formData.fullName,
        street: formData.street,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country,
        phone: formData.phone
      },
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
      customerNotes: formData.customerNotes
    });

    setIsProcessing(false);
    onOrderCompleted(orderObj.id);
    onNavigate('tracking');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center">
        <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h2 className="font-serif text-2xl font-bold text-[#1E231E]">No items in checkout queue</h2>
        <p className="text-gray-500 mt-2 text-sm">Please proceed back to the storefront to add premium bamboo and ceramic kitchen items to your bag.</p>
        <button 
          onClick={() => onNavigate('home')}
          className="mt-6 bg-[#3b5a45] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#2b4233] transition"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      
      {/* Upper Navigation Indicator */}
      <div className="mb-6">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-sm font-medium text-[#596e5d] hover:text-[#1E231E] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Kitchen Catalog</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Billing & Shipping Contact Fields */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Contact Information */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs">
              <h3 className="font-serif text-lg font-bold text-[#1E231E] mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#3b5a45]" />
                1. Delivery Coordinates
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Consumer Full Name</label>
                  <input 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                    placeholder="e.g. Jane Cooper"
                  />
                  {errors.fullName && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email Address (Invoice Delivery)</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                      placeholder="jane.cooper@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number (Carrier Dispatch)</label>
                    <input 
                      type="text" 
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                      placeholder="e.g. (503) 424-9912"
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Street Address</label>
                  <input 
                    type="text" 
                    value={formData.street}
                    onChange={(e) => setFormData(prev => ({ ...prev, street: e.target.value }))}
                    className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                    placeholder="Street name, apartment, unit number..."
                  />
                  {errors.street && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.street}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">City</label>
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                      placeholder="Portland"
                    />
                    {errors.city && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Zip Code</label>
                    <input 
                      type="text" 
                      value={formData.postalCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, postalCode: e.target.value }))}
                      className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                      placeholder="97201"
                    />
                    {errors.postalCode && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.postalCode}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Country</label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                      className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                    >
                      <option value="USA">United States</option>
                      <option value="CAN">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AUS">Australia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Driver Delivery Guidelines</label>
                  <textarea 
                    value={formData.customerNotes}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerNotes: e.target.value }))}
                    rows={2}
                    className="w-full text-xs px-3.5 py-2.5 border border-[#DDDCD9] rounded-lg focus:outline-none focus:border-[#3b5a45] focus:ring-1 focus:ring-[#3b5a45]"
                    placeholder="e.g., leave behind the ceramic flowerpot near back door porch..."
                  />
                </div>
              </div>
            </div>

            {/* Logistics shipping method */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs">
              <h3 className="font-serif text-lg font-bold text-[#1E231E] mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#3b5a45]" />
                2. Shipping Strategy
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`border rounded-lg p-4 flex items-start gap-3 cursor-pointer transition ${shippingMethod === 'Standard' ? 'border-[#3b5a45] bg-[#FAF1EE]/30' : 'border-gray-200'}`}>
                  <input 
                    type="radio" 
                    name="shipping" 
                    checked={shippingMethod === 'Standard'}
                    onChange={() => setShippingMethod('Standard')}
                    className="mt-1 text-[#3b5a45]"
                  />
                  <div>
                    <span className="block text-xs font-bold text-gray-800">Carbon-Neutral Land Fleet</span>
                    <span className="block text-[11px] text-gray-500 mt-0.5">Estimated delivery: 3-5 days. Packaged in certified compostable recycled boxes.</span>
                    <span className="block text-xs font-bold text-[#3b5a45] mt-1">
                      {cartSubtotal - discountAmount > 100 ? 'FREE' : '$5.95'}
                    </span>
                  </div>
                </label>

                <label className={`border rounded-lg p-4 flex items-start gap-3 cursor-pointer transition ${shippingMethod === 'Expedited' ? 'border-[#3b5a45] bg-[#FAF1EE]/30' : 'border-gray-200'}`}>
                  <input 
                    type="radio" 
                    name="shipping" 
                    checked={shippingMethod === 'Expedited'}
                    onChange={() => setShippingMethod('Expedited')}
                    className="mt-1 text-[#3b5a45]"
                  />
                  <div>
                    <span className="block text-xs font-bold text-gray-800">Eco-Priority Direct Freight</span>
                    <span className="block text-[11px] text-gray-500 mt-0.5">Estimated delivery: 1-2 days. Low-fuel flight optimization scheme.</span>
                    <span className="block text-xs font-bold text-[#3b5a45] mt-1">$14.95</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Payment Node selection */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs">
              <h3 className="font-serif text-lg font-bold text-[#1E231E] mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#3b5a45]" />
                3. Secure Payment Terminal
              </h3>

              <div className="flex flex-wrap gap-2 mb-4">
                {(['Credit Card', 'Bank Transfer', 'E-Wallet', 'Cash on Delivery'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`px-3 py-2 text-xs font-bold rounded-lg border transition ${paymentMethod === method ? 'bg-gray-800 text-white border-transparent' : 'bg-gray-100 text-gray-600 border-transparent hover:bg-gray-200'}`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {paymentMethod === 'Credit Card' && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Card Number</label>
                    <input 
                      type="text" 
                      value={cardDetails.number}
                      onChange={handleCardNumberChange}
                      className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#DDDCD9] rounded-lg tracking-wider font-mono focus:outline-none focus:border-[#3b5a45]"
                      placeholder="0000 0000 0000 0000"
                    />
                    {errors.cardNo && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.cardNo}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Expiry Date (MM/YY)</label>
                      <input 
                        type="text" 
                        value={cardDetails.expiry}
                        onChange={handleExpiryChange}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#DDDCD9] rounded-lg font-mono focus:outline-none focus:border-[#3b5a45]"
                        placeholder="MM/YY"
                      />
                      {errors.cardExp && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.cardExp}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">CVV Security Code</label>
                      <input 
                        type="text" 
                        maxLength={3}
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value.replace(/\D/g, '') }))}
                        className="w-full text-xs px-3.5 py-2.5 bg-white border border-[#DDDCD9] rounded-lg font-mono focus:outline-none focus:border-[#3b5a45]"
                        placeholder="123"
                      />
                      {errors.cardCvv && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.cardCvv}</p>}
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-400 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-600" />
                    Authorized transaction tokenized using PCI-DSS certified sandboxed ledger protocols.
                  </p>
                </div>
              )}

              {paymentMethod === 'Bank Transfer' && (
                <div className="p-4 bg-gray-50 rounded-lg text-xs space-y-2 border border-gray-100 text-gray-600">
                  <p className="font-bold text-gray-700">Federal Eco-Reserve Wire Routing:</p>
                  <p>Bank Name: <strong className="text-gray-800">Sustainable Green Savings Trust</strong></p>
                  <p>Route/Transit ID: <strong className="text-gray-800">4492-901B-US</strong></p>
                  <p>Acct Number: <strong className="text-gray-800">9281-2093-118</strong></p>
                  <p className="text-[10px] text-gray-400 italic">Please include your dynamically allocated Order ID as reference to speed up credit validation.</p>
                </div>
              )}

              {paymentMethod === 'E-Wallet' && (
                <div className="p-4 bg-gray-50 rounded-lg text-xs space-y-2 border border-gray-100 text-gray-600">
                  <p className="font-bold text-gray-700">Digital Wallet Instant Ingress:</p>
                  <p>Supported partners: <span className="font-semibold text-gray-800">PayPal, Google Pay, Apple Pay</span></p>
                  <p>Clicking checkout will initiate secure OAuth signature modal.</p>
                </div>
              )}

              {paymentMethod === 'Cash on Delivery' && (
                <div className="p-4 bg-gray-50 rounded-lg text-xs text-[#596e5d] space-y-1 border border-gray-100">
                  <p className="font-bold text-gray-700">Face-to-Face Settlement Policy:</p>
                  <p>Payable in physical tender to the certified DHL courier. A tiny 2% green transaction surcharge may apply.</p>
                </div>
              )}
            </div>

            {/* Action Checkout button */}
            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full bg-[#3b5a45] text-white font-bold py-4 rounded-xl text-sm hover:bg-[#2c4233] transition-all flex items-center justify-center gap-3 shadow-md outline-none ${isProcessing ? 'opacity-80 cursor-not-allowed' : ''}`}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{processingStep}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authorize Checkout Terminal — Pay ${finalTotal.toFixed(2)}</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Sidebar Order Recap with Coupon discount */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs">
            <h3 className="font-serif text-base font-bold text-[#1E231E] border-b border-gray-100 pb-3 mb-4">
              Your Cargo Summary
            </h3>

            {/* List items */}
            <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
              {cart.map((item, index) => (
                <div key={`${item.product.id}-${index}`} className="flex gap-3 text-xs items-center">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name}
                    className="w-12 h-12 rounded-lg object-cover bg-gray-50 flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#1E231E] leading-tight truncate">{item.product.name}</h4>
                    <span className="block text-[10px] text-gray-400 mt-0.5">Qty: {item.quantity} · Color: {item.selectedColor}</span>
                  </div>
                  <span className="font-bold text-[#3b5a45] flex-shrink-0">
                    ${((item.product.salePrice || item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Inline Coupon code input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2 mt-6 pt-4 border-t border-gray-100">
              <input 
                type="text" 
                placeholder="PROMO CODE (e.g. ECO20)" 
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 text-xs px-3 py-2 border border-[#DDDCD9] rounded-lg uppercase placeholder:normal-case font-mono focus:outline-none focus:ring-1 focus:ring-[#3b5a45]"
              />
              <button 
                type="submit"
                className="bg-gray-800 text-white rounded-lg text-xs px-3 hover:bg-black font-semibold"
              >
                Apply
              </button>
            </form>

            {activeCoupon && (
              <div className="flex items-center justify-between text-xs bg-green-50 text-green-700 p-2 rounded-md mt-3 font-medium">
                <span>Coupon Applied: {activeCoupon.code}</span>
                <button 
                  onClick={() => setActiveCoupon(null)}
                  className="text-red-500 font-bold"
                >
                  X
                </button>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2 text-xs pt-4 border-t border-gray-100 mt-4 text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600 font-bold">
                  <span>Carbon-Saver Discount ({activeCoupon?.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Logistics handling ({shippingMethod})</span>
                <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-[#596e5d]">
                <span>State Climate Offset Tax (8%)</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold text-[#1E231E] pt-3 border-t border-dashed border-gray-200">
                <span>Grand Total</span>
                <span className="font-mono text-base text-[#3b5a45] font-bold">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>

          {/* Secure details */}
          <div className="bg-[#FAF1EE]/40 border border-[#EDDCD5] rounded-xl p-4 text-xs text-[#596e5d] space-y-2.5">
            <h4 className="font-bold text-gray-800 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#3b5a45]" />
              Frictionless Green Shipping
            </h4>
            <p className="leading-relaxed">All Homedine checkouts support carbon offset programs utilizing sustainable electric delivery fleets and FSC-approved kraft boxes. Zero synthetic fillers used.</p>
          </div>
        </div>

      </div>

    </div>
  );
};
