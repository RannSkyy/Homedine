import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Heart, ShieldCheck, Truck, Sparkles, Star } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 text-[#1E231E]">
      
      {/* Intro Banner */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#3b5a45] block">Eco Essentials Planet-Friendly</span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal">Our Homedine Manifesto</h2>
        <p className="text-xs text-gray-500 max-w-lg mx-auto">We believe kitchenware shouldn't burden our biosphere. Our raw material batches are fully verified for environmental accountability.</p>
      </div>

      <div className="relative rounded-xl overflow-hidden h-72 shadow-xs">
        <img 
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200" 
          alt="Natural kitchenware craft"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#3b5a45]/20 mix-blend-multiply" />
      </div>

      {/* Corporate pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
        
        <div className="space-y-2 border-l-2 border-[#3b5a45] pl-4">
          <h4 className="text-sm font-bold font-serif text-gray-900">01 / FSC Certified Timber</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            All bamboo holders and chopping board wood originate from responsibly harvested, certified carbon-negative forestries. Absolutely zero clear-cutting.
          </p>
        </div>

        <div className="space-y-2 border-l-2 border-[#3b5a45] pl-4">
          <h4 className="text-sm font-bold font-serif text-gray-900">02 / Mineral-Derived Clays</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Our casseroles and premium cookers omit lead, trace PFOA, PFAS chemicals, and synthetic resins. They hold high-velocity heat purely through clean, mineral non-stick glazes.
          </p>
        </div>

        <div className="space-y-2 border-l-2 border-[#3b5a45] pl-4">
          <h4 className="text-sm font-bold font-serif text-gray-900">03 / Composting Enclosed Deliveries</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Every shipping box is sealed with plant starch glues and secured with cellular honeycomb sheets rather than plastic bubble wraps. Fully ocean-safe.
          </p>
        </div>

      </div>

      {/* Sustainable score indicator */}
      <div className="p-6 bg-[#F2ECE4]/50 border border-[#EDDCD5] rounded-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-1 max-w-md">
          <span className="text-[10px] font-bold text-[#A66C56] uppercase tracking-wider block">Eco Audit Transparency</span>
          <h4 className="font-serif text-lg font-bold text-gray-800">100% Certified Cradle-to-Cradle Life Cycle</h4>
          <p className="text-xs text-gray-500 leading-normal">Our manufacturing footprints are vetted and optimized every quarter, generating audited certificates for public ledger inspections.</p>
        </div>

        <div className="text-center font-mono p-4 bg-white border border-[#EDDCD5] rounded-lg">
          <span className="text-3xl font-serif font-bold text-[#3b5a45]">A+++</span>
          <span className="text-[9px] block uppercase text-gray-400 font-bold tracking-widest mt-0.5">Green Index</span>
        </div>
      </div>

    </div>
  );
};
