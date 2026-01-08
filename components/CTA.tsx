
import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden" id="pricing">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-purple-900/20 pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10 glass-panel rounded-[3rem] p-12 md:p-24 border-white/10 text-center overflow-hidden">
        {/* Animated background in CTA */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-cyan-600/10 rounded-full blur-[100px]"
        />

        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight mb-8"
        >
          Ready to build the <span className="text-gradient">future?</span>
        </motion.h2>
        
        <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join 2,500+ engineering teams who have already switched to NexusOS for their primary infrastructure layer.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-white text-black font-bold rounded-2xl shadow-2xl shadow-white/20"
          >
            Deploy Your First Cluster
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl backdrop-blur-xl"
          >
            Schedule Enterprise Demo
          </motion.button>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Uptime', val: '99.999%' },
            { label: 'Latency', val: '<2ms' },
            { label: 'Scale', val: 'Infinite' },
            { label: 'Support', val: '24/7' },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-xs font-mono text-white/30 uppercase mb-1">{item.label}</div>
              <div className="text-lg font-bold">{item.val}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA;
