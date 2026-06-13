import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { 
  ArrowRight, Sparkles, Star, CheckCircle, ChevronLeft, ChevronRight, 
  ShoppingBag, ShieldCheck, Mail, Heart, ArrowLeft 
} from 'lucide-react';
import { Product } from '../types';

interface StorefrontProps {
  onNavigate: (page: string) => void;
}

export const CustomerStorefront: React.FC<StorefrontProps> = ({ onNavigate }) => {
  const { products, addToCart, wishlist, toggleWishlist, searchTerm } = useApp();

  // Active Category Filter
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Carousel offsets
  const [carouselOffset, setCarouselOffset] = useState(0);

  // Keep track of chosen colors for products individually
  const [chosenColors, setChosenColors] = useState<Record<string, string>>({});

  // Categories list
  const categories = ['All', 'Drinkware', 'Cookware', 'Appliances', 'Storage'];

  // Filter products based on category AND global search term
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = searchTerm === '' || 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Color Swatch Selection Handler
  const handleColorSelect = (productId: string, colorHex: string) => {
    setChosenColors((prev) => ({
      ...prev,
      [productId]: colorHex
    }));
  };

  const nextCarousel = () => {
    if (carouselOffset < filteredProducts.length - 4) {
      setCarouselOffset(prev => prev + 1);
    }
  };

  const prevCarousel = () => {
    if (carouselOffset > 0) {
      setCarouselOffset(prev => prev - 1);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Hero Banner matching original layout */}
      <section className="relative max-w-7xl mx-auto px-4 md:px-8 pt-4">
        <div className="relative rounded-2xl overflow-hidden bg-[#2d4032] text-[#FAF9F6] min-h-[500px] flex flex-col justify-end p-6 md:p-12">
          
          {/* Background image mockup with high quality kitchen overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1600" 
              alt="Homedine Sustainable Green Kitchen" 
              className="w-full h-full object-cover opacity-35 filter brightness-90 mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            {/* Soft gradient bottom-up */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          </div>

          {/* Foreground Title & Interactive Elements */}
          <div className="relative z-10 max-w-2xl space-y-4">
            
            <h1 className="font-serif text-4xl md:text-6xl font-normal leading-tight tracking-tight">
              Eco-Friendly <br className="hidden md:inline" />
              <span className="italic font-serif font-light text-[#dfba97]">Kitchenware</span> for <br />
              a greener home
            </h1>

            <p className="text-sm md:text-base text-[#dfdfdb]/90 font-medium max-w-lg leading-relaxed">
              We specialize in durable double-walled thermal flasks, natural beeswax organic chopping boards, 
              and cast composites to reduce home plastic footprint by 74%. Feel the organic quality.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button 
                onClick={() => {
                  const el = document.getElementById('bestselling-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#FAF9F6] text-[#1E231E] px-6 py-3 rounded-full text-xs font-bold hover:bg-[#e2e1dd] active:scale-98 transition flex items-center gap-2 group shadow-lg"
              >
                <span>Shop now</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </button>

              {/* Extra banner credit text */}
              <span className="text-[11px] text-gray-300 italic">
                Urgency-inspired eco staples. Highly limited raw batches.
              </span>
            </div>

          </div>

          {/* Overlay Box matching 96% score indicator in design */}
          <div className="absolute top-6 right-6 md:top-12 md:right-12 z-10 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-5 max-w-[200px] text-left hidden sm:block">
            <p className="text-[10px] uppercase font-bold tracking-wider text-[#dfba97] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Certified Standard
            </p>
            <p className="text-xs font-medium text-gray-200 mt-1 leading-normal">
              Natural. Sustainable. Eco-conscious.
            </p>
            
            {/* Visual indicator */}
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-serif font-bold text-white font-mono">96%</span>
              <span className="text-[10px] text-emerald-400 font-bold font-mono">SCORE</span>
            </div>
            
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div className="bg-[#dfba97] h-full rounded-full" style={{ width: '96%' }} />
            </div>
          </div>

        </div>
      </section>

      {/* 2. Introduction & Product Filters row */}
      <section id="bestselling-section" className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-6 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b5a45] block">Eco Essentials Planet-Friendly</span>
            <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#1E231E] mt-1 relative inline-block">
              Bestselling <span className="italic font-serif">✨ Products</span>
            </h2>
          </div>

          {/* Interactive filter categories */}
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setCarouselOffset(0); }}
                className={`px-3 py-1.5 rounded-full transition ${selectedCategory === cat ? 'bg-[#3b5a45] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Product grid displaying original items in sliders */}
        {filteredProducts.length === 0 ? (
          <div className="border border-dashed border-[#DDDCD9] rounded-xl p-16 text-center text-[#596e5d]">
            <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <p className="font-serif text-lg font-bold text-[#1E231E]">No items fit search tags</p>
            <p className="text-xs max-w-sm mx-auto mt-1">Please try modifying your keywords or category selections in the filter bar.</p>
          </div>
        ) : (
          <div className="relative">
            
            {/* Grid display with carousel transition offsets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-300">
              {filteredProducts
                .slice(carouselOffset, carouselOffset + 4)
                .map((product) => {
                  const defaultColor = product.colors && product.colors[0];
                  const activeColor = chosenColors[product.id] || defaultColor || '#ffffff';
                  
                  return (
                    <div 
                      key={product.id} 
                      className="group bg-white rounded-xl border border-[#DDDCD9] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#1E231E] transition-all duration-300 relative"
                    >
                      {/* Badge in design */}
                      {product.badge && (
                        <span className="absolute top-3 left-3 z-10 text-[10px] font-bold bg-[#FAF9F6] text-gray-700 px-2 py-0.5 rounded-full shadow-xs uppercase tracking-wider">
                          {product.badge}
                        </span>
                      )}

                      {/* Tap to Wishlist */}
                      <button 
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-3 right-3 z-10 p-1.5 bg-white/80 hover:bg-white rounded-full text-gray-500 hover:text-red-500 transition shadow-sm"
                      >
                        <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'text-red-500 fill-red-500' : ''}`} />
                      </button>

                      {/* Product Image Panel */}
                      <div className="relative bg-gray-50 aspect-square overflow-hidden">
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Descriptions and Color swatches */}
                      <div className="p-4 flex flex-col flex-1 justify-between bg-[#FAF9F6]">
                        <div>
                          
                          {/* Color swatches */}
                          {product.colors && product.colors.length > 0 && (
                            <div className="flex gap-1.5 mb-2.5">
                              {product.colors.map((colorHex) => (
                                <button
                                  key={colorHex}
                                  onClick={() => handleColorSelect(product.id, colorHex)}
                                  className={`w-4 h-4 rounded-full border transition-all ${activeColor === colorHex ? 'ring-2 ring-[#3b5a45] scale-105' : 'border-gray-300'}`}
                                  style={{ backgroundColor: colorHex }}
                                  title={colorHex}
                                />
                              ))}
                            </div>
                          )}

                          <h3 
                            className="text-xs font-bold text-[#1E231E] line-clamp-2 hover:underline cursor-pointer"
                            onClick={() => onNavigate('home')} // scroll back up
                          >
                            {product.name}
                          </h3>

                          {/* Tag badges */}
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {product.tags.slice(0, 2).map(t => (
                              <span key={t} className="text-[9px] bg-white text-gray-500 px-1.5 py-0.2 rounded-full border border-gray-100 font-mono">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Price & Cart CTA */}
                        <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                          <div>
                            {product.salePrice ? (
                              <div className="flex gap-1.5 items-baseline">
                                <span className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</span>
                                <span className="text-[#3b5a45] font-bold text-sm">${product.salePrice.toFixed(2)}</span>
                              </div>
                            ) : (
                              <span className="text-[#3b5a45] font-bold text-sm">${product.price.toFixed(2)}</span>
                            )}
                          </div>

                          <button 
                            onClick={() => addToCart(product, 1, activeColor)}
                            className="bg-gray-800 text-white hover:bg-[#3b5a45] text-[10px] font-bold px-3 py-1.5 rounded-full transition flex items-center gap-1 active:scale-95"
                          >
                            <span>+ Cart</span>
                          </button>
                        </div>

                      </div>

                    </div>
                  );
                })}
            </div>

            {/* Slider arrows indicator */}
            {filteredProducts.length > 4 && (
              <div className="flex justify-center gap-2 mt-6">
                <button 
                  onClick={prevCarousel}
                  disabled={carouselOffset === 0}
                  className={`p-2 rounded-full border ${carouselOffset === 0 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-[#DDDCD9] text-gray-700 hover:bg-gray-100'} bg-white transition`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={nextCarousel}
                  disabled={carouselOffset >= filteredProducts.length - 4}
                  className={`p-2 rounded-full border ${carouselOffset >= filteredProducts.length - 4 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-[#DDDCD9] text-gray-700 hover:bg-gray-100'} bg-white transition`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        )}
      </section>

      {/* 4. Panoramic visual kitchen divider */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="relative rounded-2xl overflow-hidden h-[340px] shadow-sm">
          <img 
            src="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=1600" 
            alt="Seamless sage green kitchen details" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute bottom-6 left-6 md:left-12 text-white max-w-sm">
            <span className="text-[10px] font-bold uppercase bg-[#3b5a45] px-2 py-0.5 rounded text-[#E6F3E6]">Craftsmanship</span>
            <p className="font-serif text-lg md:text-xl font-normal mt-2 leading-relaxed">
              Designed dynamically to prioritize natural airflow, organic textures, and biodegradable kitchen tools.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Split New Arrivals Spotlight & Featured Carousels */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* New Arrival Feature Grid - Replaces Right Strip */}
        <div className="lg:col-span-8 bg-white border border-[#DDDCD9] rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center shadow-xs">
          <div className="flex-1 space-y-4">
            <span className="text-[10px] bg-[#E6F3E6] text-[#3b5a45] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">New Arrival</span>
            <h3 className="font-serif text-2xl font-normal text-gray-900">
              OasisSteam <br />
              <span className="italic font-serif">Ceramic Clay Cooker</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Showcases a colorful array of fresh, mineral-rich heat rings. Highly optimized for energy conservation schemes, zero synthetic paint modifiers, and safe food storage. Fully chemical-free.
            </p>
            <button 
              onClick={() => {
                const el = document.getElementById('bestselling-section');
                el?.scrollIntoView({ behavior: 'smooth' });
                setSelectedCategory('Cookware');
              }}
              className="mt-2 text-xs font-bold text-[#3b5a45] hover:underline flex items-center gap-1.5"
            >
              Explore Cookware
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full md:w-64 aspect-square rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=600" 
              alt="OasisSteam Clay cooker pot" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Quick Collections - matches design carousels */}
        <div className="lg:col-span-4 bg-[#F2ECE4]/50 border border-[#EDDCD5] rounded-xl p-6 space-y-4">
          <h3 className="font-serif text-sm font-bold text-[#1E231E]">Featured Collections</h3>
          <div className="space-y-3">
            {[
              { name: 'CupEco Thermal Tumblers', count: '12 items', cat: 'Drinkware' },
              { name: 'EcoSpoonery Fine Cutlery', count: '8 items', cat: 'Storage' },
              { name: 'NatureSip Bamboo Storage', count: '5 items', cat: 'Storage' }
            ].map((col, idx) => (
              <div 
                key={idx} 
                onClick={() => {
                  setSelectedCategory(col.cat);
                  const el = document.getElementById('bestselling-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white p-3 rounded-lg border border-gray-100 flex justify-between items-center hover:border-[#3b5a45] cursor-pointer transition shadow-xs"
              >
                <div>
                  <h4 className="text-xs font-bold text-gray-800">{col.name}</h4>
                  <span className="text-[10px] text-gray-400 font-medium">{col.count}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#3b5a45]" />
              </div>
            ))}
          </div>

          {/* Quick promotion voucher info */}
          <div className="bg-[#FAF9F6] border border-gray-200 p-3 rounded-lg text-[10px] text-gray-500">
            <span className="font-bold text-gray-700 block uppercase mb-0.5">Weekend Campaign Active</span>
            Save 20% on FSC sustainable storage units using checkout coupon code <strong className="text-[#3b5a45] font-mono">ECO20</strong>.
          </div>
        </div>

      </section>

      {/* 6. Rating banner and reviews sliders */}
      <section className="bg-[#FAF9F6] border-t border-b border-[#E1DEE0] py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center border-b border-gray-200 pb-10">
            
            <div className="text-center lg:text-left space-y-1">
              <div className="flex justify-center lg:justify-start items-center gap-1.5">
                <span className="text-4xl font-serif font-bold text-gray-900 font-mono">4.9</span>
                <span className="text-xs text-gray-500 font-semibold italic mt-2">/ 5 rating</span>
              </div>
              <div className="flex justify-center lg:justify-start gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
              </div>
              <p className="text-xs text-gray-500 mt-2 font-medium">
                More than <strong className="text-gray-900">25,000 Verified 5-Star Reviews</strong> from eco-conscious cooks.
              </p>
            </div>

            <div className="lg:col-span-2 text-center lg:text-left">
              <h3 className="font-serif text-lg md:text-xl font-normal text-gray-800 leading-relaxed">
                "Thoughtful, planet-prioritizing products that stand the test of time. Beautiful, non-toxic, and truly green."
              </h3>
            </div>

          </div>

          {/* Customer Reviews Cards matching screenshot */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {[
              {
                name: "Jane Cooper",
                role: "Nutritionist",
                comment: "Homedine's glass jars are awesome for storage, and the bamboo utensils are perfect for daily use!",
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
              },
              {
                name: "Darlene Robertson",
                role: "Culinary Instructor",
                comment: "Fantastic products and fast delivery. My kitchen feels so much greener and cleaner!",
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
              },
              {
                name: "Jacob Jones",
                role: "Food Blogger",
                comment: "Love Homedine's eco-style! Glass jars keep things fresh, and bamboo utensils are so chic.",
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
              },
              {
                name: "Esther Howard",
                role: "Sous Chef",
                comment: "The sustainable materials are top-tier. My bamboo utensils survived daily commercial kitchens.",
                img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
              }
            ].map((usr, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-[#DDDCD9] shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex gap-0.5 text-amber-400 mb-2">
                    {[...Array(5)].map((_, star) => <Star key={star} className="w-3 h-3 fill-amber-400" />)}
                  </div>
                  <p className="text-xs text-gray-600 italic leading-relaxed">
                    "{usr.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-2.5 mt-4 pt-4 border-t border-gray-100">
                  <img 
                    src={usr.img} 
                    alt={usr.name} 
                    className="w-8 h-8 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-gray-800 leading-tight">{usr.name}</h5>
                    <span className="text-[10px] text-gray-400 block">{usr.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Sustainability commitment text */}
      <footer className="max-w-4xl mx-auto px-4 text-center space-y-6 pt-10">
        
        <p className="font-serif text-lg md:text-xl text-[#3b5a45] leading-relaxed">
          Discover our commitment to <strong className="text-[#1E231E]">sustainable materials</strong>, low-impact production, 
          and <strong className="text-[#1E231E]">ethical sourcing</strong> partnerships — all crafted to support a healthier planet and a 
          <strong className="text-emerald-700"> greener kitchen</strong>.
        </p>

        <div className="flex justify-center gap-6 text-xs text-gray-400 uppercase tracking-widest font-bold">
          <span>● FSC Wood</span>
          <span>● Non-Toxic Ceramics</span>
          <span>● Carbon Free Shipping</span>
        </div>

      </footer>

    </div>
  );
};
