import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Truck, CheckCircle, Package, ShieldCheck, MapPin, Search, Calendar, ChevronRight } from 'lucide-react';
import { OrderStatus } from '../types';

interface OrderTrackingProps {
  onNavigate: (page: string) => void;
  lastOrderId?: string;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ onNavigate, lastOrderId }) => {
  const { orders, updateOrderStatus, triggerToast } = useApp();
  const [searchId, setSearchId] = useState(lastOrderId || (orders.length > 0 ? orders[0].id : ''));
  const [selectedOrderId, setSelectedOrderId] = useState<string>(lastOrderId || (orders.length > 0 ? orders[0].id : ''));

  const activeOrder = orders.find(o => o.id.toUpperCase() === selectedOrderId.toUpperCase());

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    const find = orders.find(o => o.id.toUpperCase() === searchId.trim().toUpperCase());
    if (find) {
      setSelectedOrderId(find.id);
      triggerToast('Order Located', `Displaying routing log metrics for ${find.id}.`, 'success');
    } else {
      triggerToast('Receipt Not Found', 'That order ID was not registered in our local server registry.', 'warning');
    }
  };

  // Progression phases helper
  const steps: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'Pending', label: 'Order Registered', desc: 'Secure transaction checklist initiated.' },
    { status: 'Paid', label: 'Balance Cleared', desc: 'Authorized payment processed successfully.' },
    { status: 'Processing', label: 'Processing Allocation', desc: 'Securing cargo from nearest sustainable depot.' },
    { status: 'Packed', label: 'Eco-Wrapping', desc: 'Protected with honeycomb kraft wrap and paper seals.' },
    { status: 'Shipped', label: 'In Transit', desc: 'En route via carbon-offset electric fleet.' },
    { status: 'Delivered', label: 'Hand Delivered', desc: 'Frictionless handover confirmed.' }
  ];

  // Advance Order phase manually to simulate live courier transitions
  const handleSimulateShipping = () => {
    if (!activeOrder) return;

    const currentIdx = steps.findIndex(s => s.status === activeOrder.status);
    if (currentIdx === -1 || currentIdx === steps.length - 1) {
      triggerToast('Simulation Completed', 'This order has already reached final carbon-neutral delivery.', 'info');
      return;
    }

    const nextStep = steps[currentIdx + 1];
    let note = '';
    
    if (nextStep.status === 'Paid') {
      note = 'Transaction authorized over sandbox ledger gateway.';
    } else if (nextStep.status === 'Processing') {
      note = 'Assigned to Depot-West Warehouse unit.';
    } else if (nextStep.status === 'Packed') {
      note = 'Package enclosed in 100% biodegradable FSC cardboard.';
    } else if (nextStep.status === 'Shipped') {
      note = 'Airway bill allocated. Courier transit dispatched.';
    } else if (nextStep.status === 'Delivered') {
      note = 'Package collected at residence. Signature recorded.';
    }

    updateOrderStatus(activeOrder.id, nextStep.status, note);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="font-serif text-3xl font-bold text-[#1E231E]">Global Logistics Tracking</h2>
        <p className="text-xs text-gray-500 mt-1">Check verified timelines, routing steps, and environmental offset logs.</p>
      </div>

      {/* Lookup Bar */}
      <form onSubmit={handleSearchSubmit} className="max-w-md mx-auto mb-8 flex gap-2">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input 
            type="text" 
            placeholder="Search order format e.g. ORD-98210" 
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full text-xs py-2.5 pl-9 pr-4 bg-white border border-[#DDDCD9] rounded-lg tracking-wider font-mono focus:outline-none focus:border-[#3b5a45]"
          />
        </div>
        <button 
          type="submit"
          className="bg-[#3b5a45] text-white px-4 rounded-lg text-xs font-semibold hover:bg-[#2b4233] transition"
        >
          Track Now
        </button>
      </form>

      {activeOrder ? (
        <div className="space-y-6">
          
          {/* Card Overview */}
          <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-bold text-[#1E231E]">{activeOrder.id}</span>
                <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${activeOrder.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700 animate-pulse'}`}>
                  ● {activeOrder.status}
                </span>
              </div>
              <p className="text-xs text-gray-400 flex items-center gap-1.5 mt-1">
                <Calendar className="w-3.5 h-3.5" />
                Submitted on: {new Date(activeOrder.createdAt).toLocaleDateString()} {new Date(activeOrder.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            <div className="flex flex-col md:items-end">
              <span className="text-xs text-gray-400">Total Premium Balance:</span>
              <span className="font-mono text-lg font-bold text-[#3b5a45]">${activeOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Steps timeline stepper */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs md:col-span-7">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-sm font-bold text-[#1E231E] flex items-center gap-2">
                  <Truck className="w-4.5 h-4.5 text-[#3b5a45]" />
                  Transit Verification Logs
                </h3>

                {/* Simulation button */}
                {activeOrder.status !== 'Delivered' && activeOrder.status !== 'Cancelled' && (
                  <button 
                    onClick={handleSimulateShipping}
                    className="p-1 px-2.5 text-[10px] font-bold bg-[#E6F3E6] text-[#3b5a45] rounded-full hover:bg-[#c9e6c9] transition flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-[#3b5a45]" />
                    Fulfill Next Stage
                  </button>
                )}
              </div>

              {/* Steps Layout */}
              <div className="relative pl-6 border-l border-gray-200 ml-3 space-y-6">
                {steps.map((step, idx) => {
                  const oIdx = steps.findIndex(s => s.status === activeOrder.status);
                  const isCompleted = idx <= oIdx;
                  const isCurrent = idx === oIdx;

                  return (
                    <div key={idx} className="relative">
                      {/* Badge Icon bullet */}
                      <span className={`absolute -left-9 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white ${isCompleted ? 'bg-[#3b5a45] text-white' : 'bg-gray-100 text-gray-400'}`}>
                        {isCompleted ? '✓' : idx + 1}
                      </span>

                      <div>
                        <h4 className={`text-xs font-bold ${isCurrent ? 'text-[#3b5a45]' : isCompleted ? 'text-gray-800' : 'text-gray-400'}`}>
                          {step.label}
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">{step.desc}</p>

                        {/* If matched with order logs, show exact timestamp */}
                        {isCompleted && (
                          <div className="text-[9px] text-[#A5BBA5] font-mono mt-1">
                            Verified log step certified
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recipient Details & Dispatch Info */}
            <div className="bg-white rounded-xl border border-[#DDDCD9] p-6 shadow-xs md:col-span-5 space-y-5">
              
              {/* Shipping Address */}
              <div>
                <h4 className="text-xs font-bold text-gray-700 flex items-center gap-1.5 mb-2.5 uppercase tracking-wide">
                  <MapPin className="w-4 h-4 text-[#3b5a45]" />
                  Secure Delivery To:
                </h4>
                <div className="text-xs space-y-0.5 text-gray-500">
                  <p className="font-bold text-gray-800">{activeOrder.shippingAddress.fullName}</p>
                  <p>{activeOrder.shippingAddress.street}</p>
                  <p>{activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.postalCode}</p>
                  <p>{activeOrder.shippingAddress.country}</p>
                  <p className="pt-1 text-[#596e5d]">Tel: {activeOrder.shippingAddress.phone}</p>
                </div>
              </div>

              {/* Special instructions */}
              {activeOrder.customerNotes && (
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 text-[11px] text-gray-500">
                  <p className="font-bold text-gray-700 mb-1">Customer instructions:</p>
                  <p className="italic">"{activeOrder.customerNotes}"</p>
                </div>
              )}

              {/* Tracking ID details */}
              <div className="pt-4 border-t border-gray-100 text-xs">
                <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Carbon-Offset Dispatch Registry</span>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-mono text-gray-600">DHL Green Service No</span>
                  <span className="font-mono font-bold text-gray-800">{activeOrder.trackingNumber || 'HS-PENDING-US'}</span>
                </div>
              </div>

            </div>

          </div>

          {/* Action to continue shopping */}
          <div className="text-center pt-4">
            <button
              onClick={() => onNavigate('home')}
              className="bg-[#3b5a45] text-white px-5 py-2 hover:bg-[#2c4031] transition rounded-lg text-xs font-bold"
            >
              Continue Shopping Storefront
            </button>
          </div>

        </div>
      ) : (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center text-gray-400">
          <Truck className="w-12 h-12 mx-auto text-gray-300 mb-3" />
          <p className="font-serif text-lg font-bold text-[#1E231E]">No order target selected</p>
          <p className="text-xs max-w-sm mx-auto mt-1">Please insert a valid client-side billing receipt code above to investigate carbon offset delivery timelines.</p>
        </div>
      )}

    </div>
  );
};
