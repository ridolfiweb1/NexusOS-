
import React from 'react';
import { motion } from 'framer-motion';
import { STEPS } from '../constants';

const Scrollytelling: React.FC = () => {
  return (
    <section className="py-24 px-6" id="story">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-cyan-400 font-mono text-xs tracking-widest uppercase">The Nexus Way</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 font-display">Seamless transformation.</h2>
        </div>

        <div className="space-y-24 relative">
          <div className="absolute top-0 left-12 bottom-0 w-[1px] bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-transparent hidden md:block"></div>
          
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col md:flex-row gap-8 md:gap-20 items-start relative"
            >
              <div className="w-24 h-24 rounded-full glass-panel flex items-center justify-center shrink-0 border-white/20 z-10 relative">
                <span className="text-3xl font-bold text-gradient">{step.number}</span>
                <div className="absolute inset-0 bg-cyan-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="pt-2">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{step.title}</h3>
                <p className="text-lg text-white/50 leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Scrollytelling;
