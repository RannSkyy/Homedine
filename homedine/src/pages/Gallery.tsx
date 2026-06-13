import React, { useState } from 'react';
import { Sparkles, Heart, ChevronRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeThumb, setActiveThumb] = useState(0);

  const galleryItems = [
    {
      title: "SizzlePro Non-Stick Pan",
      desc: "Cast composite with dynamic heat delivery core.",
      img: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Grain Slice Board Duo",
      desc: "Aromatic lamination sustainable FSC beeswax finish.",
      img: "https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Bamboo Utensil Set",
      desc: "Zero synthetic paint modifiers. Odor resistant.",
      img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Glow Pot Ceramic",
      desc: "Earthy clay cooker displaying mineral glazes.",
      img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "StoneSip Ceramic Cup",
      desc: "Hand-thrown coarse stoneware cups finished in cozy grey sage.",
      img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-12 text-[#1E231E]">
      
      {/* Intro */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#3b5a45] block">Meticulously Curated Design Ideas</span>
        <h2 className="font-serif text-3xl font-normal leading-normal">
          Thoughtful, Planet-Prioritizing Ideas <br />
          and Inspiration <span className="italic font-serif">✨ Gallery</span>
        </h2>
        <p className="text-xs text-gray-500 max-w-md mx-auto">Explore gorgeous spaces incorporating sustainable clay casseroles and bamboo chopping blocks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Large Stage Display */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative rounded-2xl overflow-hidden h-[420px] bg-gray-50 shadow-sm border border-[#DDDCD9]">
            <img 
              src={galleryItems[activeThumb].img} 
              alt={galleryItems[activeThumb].title} 
              className="w-full h-full object-cover transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-white max-w-md">
              <span className="text-[9px] font-bold bg-[#3b5a45] px-2 py-0.5 rounded uppercase font-mono tracking-wider">Spotlight Design</span>
              <h3 className="font-serif text-xl font-normal mt-1.5">{galleryItems[activeThumb].title}</h3>
              <p className="text-xs text-gray-200 mt-1">{galleryItems[activeThumb].desc}</p>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector list */}
        <div className="lg:col-span-4 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#3b5a45] pl-1">Interactive Elements</h4>
          
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {galleryItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveThumb(idx)}
                className={`w-full text-left p-2.5 rounded-lg border transition flex gap-3 items-center ${activeThumb === idx ? 'bg-white border-[#3b5a45] shadow-xs' : 'bg-[#FAF9F6] border-[#DDDCD9] hover:bg-white'}`}
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-12 h-12 object-cover rounded"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-extrabold text-gray-900 truncate">{item.title}</h5>
                  <p className="text-[10px] text-gray-500 truncate mt-0.5">{item.desc}</p>
                </div>
                {activeThumb === idx && (
                  <span className="w-1.5 h-1.5 bg-[#3b5a45] rounded-full flex-shrink-0" />
                )}
              </button>
            ))}
          </div>

          <p className="text-[10px] text-gray-400 pl-1 leading-normal italic">
            *Tap any inspired culinary setup in the carousel to project it into the spacious spotlight lens.
          </p>
        </div>

      </div>

    </div>
  );
};
