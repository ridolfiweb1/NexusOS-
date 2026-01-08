
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import InteractiveFeatures from './components/InteractiveFeatures';
import Scrollytelling from './components/Scrollytelling';
import CTA from './components/CTA';

const App: React.FC = () => {
  // Smooth scroll logic or any global observers can go here
  useEffect(() => {
    // Custom cursor or other high-end interactions can be initialized here
  }, []);

  return (
    <div className="mesh-gradient min-h-screen selection:bg-cyan-500/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <section className="relative z-10 px-6 py-12 flex justify-center items-center gap-12 border-y border-white/5 bg-white/[0.02]">
          <span className="text-white/30 text-xs font-mono uppercase tracking-widest">Trusted by industry leaders</span>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale contrast-125">
             <span className="font-display font-bold text-2xl tracking-tighter">LINEAR</span>
             <span className="font-display font-bold text-2xl tracking-tighter italic">Stripe</span>
             <span className="font-display font-bold text-2xl tracking-tighter">VERCEL</span>
             <span className="font-display font-bold text-2xl tracking-tighter uppercase">Nasa</span>
          </div>
        </section>

        <Benefits />
        <Scrollytelling />
        <InteractiveFeatures />
        
        {/* Technical Section Concept Overlay */}
        <section className="py-24 px-6 bg-[#050505] overflow-hidden relative" id="tech">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-cyan-500 stroke-[0.1]">
               <circle cx="50" cy="50" r="40" fill="none" />
               <circle cx="50" cy="50" r="30" fill="none" />
               <circle cx="50" cy="50" r="20" fill="none" />
               <path d="M50 10 L50 90 M10 50 L90 50" />
            </svg>
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-12">Built for engineers, <br/>by engineers.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
              <div className="glass-panel p-8 rounded-3xl border-white/5">
                <h4 className="font-mono text-cyan-400 text-sm mb-4">01 // PERFORMANCE</h4>
                <p className="text-white/50 text-sm leading-relaxed">Written in a custom low-level abstraction that bypasses the traditional virtualization tax. 0% cold starts, 100% execution efficiency.</p>
              </div>
              <div className="glass-panel p-8 rounded-3xl border-white/5">
                <h4 className="font-mono text-purple-400 text-sm mb-4">02 // SCALABILITY</h4>
                <p className="text-white/50 text-sm leading-relaxed">Proprietary "Liquid Scaling" logic adapts your compute footprint in real-time, billed per instruction cycle rather than per hour.</p>
              </div>
              <div className="glass-panel p-8 rounded-3xl border-white/5">
                <h4 className="font-mono text-pink-400 text-sm mb-4">03 // RELIABILITY</h4>
                <p className="text-white/50 text-sm leading-relaxed">Multi-consensus validation ensure that state is never corrupted. Even if a third of the internet goes dark, your app stays live.</p>
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">N</div>
              <span className="font-display font-bold text-xl tracking-tight">NexusOS</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Engineering the substrate of the next digital era. Designed in California, distributed globally.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Platform</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Edge Locations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Media Kit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Legal</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs font-mono">© 2026 NEXUS OPERATING SYSTEMS INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 text-white/20">
             <span className="hover:text-white transition-colors cursor-pointer font-mono text-xs">TWITTER</span>
             <span className="hover:text-white transition-colors cursor-pointer font-mono text-xs">GITHUB</span>
             <span className="hover:text-white transition-colors cursor-pointer font-mono text-xs">DISCORD</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
