import React from 'react';
import { 
  Sparkles, Download, Wand2, BookOpen, 
  ArrowRight, X, Link, Aperture, Menu 
} from 'lucide-react';
import Background from './components/Background';
import flowerThumb from './assets/auto-hero.png';

const App = () => {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden selection:bg-white/20">
      <Background />
      
      {/* Content Layer (z-10 as requested) */}
      <main className="relative z-10 flex flex-col lg:flex-row min-h-screen w-full p-4 lg:p-6 gap-6">
        
        {/* Left Panel (52%) */}
        <div className="relative w-full lg:w-[52%] min-h-[calc(100vh-3rem)]">
          <div className="liquid-glass-strong absolute inset-0 rounded-[2rem] flex flex-col p-8 lg:p-12">
            
            {/* Nav */}
            <nav className="flex items-center justify-between w-full mb-16 lg:mb-24">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Bloom" className="w-8 h-8 rounded-lg" />
                <span className="text-2xl font-semibold tracking-tighter">bloom</span>
              </div>
              
              <button className="liquid-glass flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:scale-105 transition-transform">
                <span>Menu</span>
                <Menu size={16} />
              </button>
            </nav>

            {/* Hero Center */}
            <div className="flex-1 flex flex-col justify-center items-start">
              <img src="/logo.png" alt="Bloom Large" className="w-20 h-20 mb-8 rounded-2xl" />
              <h1 className="text-5xl lg:text-7xl leading-[1.1] tracking-[-0.05em] mb-8 max-w-2xl">
                Transforming the <br />
                <em className="font-serif italic text-white/80 not-italic">future of dealerships</em> AI
              </h1>
              
              <button className="liquid-glass-strong px-8 py-4 rounded-full flex items-center gap-4 hover:scale-105 transition-transform group mb-12">
                <span className="text-lg font-medium">Explore Now</span>
                <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                  <Download size={16} />
                </div>
              </button>

              <div className="flex flex-wrap gap-3">
                {["Inventory Intelligence", "Sales Automation", "Service Optimization"].map((pill) => (
                  <span key={pill} className="liquid-glass px-5 py-2 rounded-full text-xs text-white/80">
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Quote */}
            <div className="mt-12 lg:mt-24 pt-12 border-t border-white/5">
              <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4 font-semibold">
                Visionary Design
              </div>
              <div className="text-xl lg:text-2xl leading-relaxed max-w-md">
                "We <em className="font-serif italic text-white/80">envisioned</em> a dealership with <em className="font-serif italic text-white/80">no limits</em>."
              </div>
              <div className="flex items-center gap-4 mt-6">
                <div className="h-[1px] w-8 bg-white/20" />
                <span className="text-xs font-semibold tracking-widest text-white/60">MARCUS AURELIO</span>
                <div className="h-[1px] w-8 bg-white/20" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel (48% - Desktop only) */}
        <div className="hidden lg:flex flex-col w-full lg:w-[48%] gap-6">
          
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="liquid-glass flex items-center gap-4 px-4 py-2.5 rounded-full">
              <X size={18} className="text-white hover:text-white/80 transition-colors cursor-pointer" />
              <Link size={18} className="text-white hover:text-white/80 transition-colors cursor-pointer" />
              <Aperture size={18} className="text-white hover:text-white/80 transition-colors cursor-pointer" />
              <div className="w-[1px] h-4 bg-white/10 mx-1" />
              <ArrowRight size={18} className="text-white hover:text-white/80 transition-colors cursor-pointer" />
            </div>
            
            <button className="liquid-glass-strong w-12 h-12 flex items-center justify-center rounded-full hover:scale-105 transition-transform">
              <Sparkles size={20} />
            </button>
          </div>

          {/* Community Card */}
          <div className="liquid-glass p-6 rounded-[2.5rem] w-64 ml-auto">
            <h3 className="text-lg font-medium mb-2">Join our ecosystem</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Connect with 500+ elite dealerships streamlining operations with AI.
            </p>
          </div>

          {/* Bottom Features Segment */}
          <div className="mt-auto liquid-glass p-6 lg:p-10 rounded-[2.5rem] flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="liquid-glass p-6 rounded-3xl group cursor-pointer hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <Wand2 size={20} />
                </div>
                <h4 className="text-base font-medium mb-1">AI Analytics</h4>
                <p className="text-xs text-white/50">Real-time dealer insights</p>
              </div>
              
              <div className="liquid-glass p-6 rounded-3xl group cursor-pointer hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <BookOpen size={20} />
                </div>
                <h4 className="text-base font-medium mb-1">Sales Archive</h4>
                <p className="text-xs text-white/50">Historical performance</p>
              </div>
            </div>

            {/* Bottom Card */}
            <div className="liquid-glass p-5 rounded-3xl flex items-center gap-5 hover:scale-[1.01] transition-transform cursor-pointer">
              <img 
                src={flowerThumb} 
                alt="Automotive Interface" 
                className="w-24 h-16 object-cover rounded-xl"
              />
              <div className="flex-1">
                <h4 className="text-base font-medium">Smart Inventory Hub</h4>
                <p className="text-xs text-white/50 mt-0.5">Automated stock optimization</p>
              </div>
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <span className="text-xl">+</span>
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
