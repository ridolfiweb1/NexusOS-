
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TECH_STATS } from '../constants';
import { Database, Terminal, LineChart } from 'lucide-react';

const FEATURES = [
  {
    id: 'analytics',
    label: 'Real-time Analytics',
    icon: <LineChart className="w-4 h-4" />,
    title: 'Advanced Observability',
    desc: 'Monitor every single request with sub-nanosecond precision across your entire stack.',
    content: (
      <div className="w-full h-64 md:h-80 pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={TECH_STATS}>
            <defs>
              <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="name" stroke="#ffffff30" fontSize={10} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ background: '#0a0a0a', border: '1px solid #ffffff20', borderRadius: '12px' }} 
              itemStyle={{ color: '#00f2ff' }}
            />
            <Area type="monotone" dataKey="performance" stroke="#00f2ff" fillOpacity={1} fill="url(#colorPerf)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    )
  },
  {
    id: 'database',
    label: 'Distributed Storage',
    icon: <Database className="w-4 h-4" />,
    title: 'Edge Persistence',
    desc: 'Our global database layer replicates state automatically within the physical limits of light.',
    content: (
      <div className="p-8 font-mono text-xs text-cyan-400 space-y-2">
        <p className="text-white/20">// Global State Syncing...</p>
        <p>→ Region: us-east-1 [SUCCESS]</p>
        <p>→ Region: eu-west-1 [SUCCESS]</p>
        <p>→ Region: ap-northeast-1 [SUCCESS]</p>
        <div className="h-4 w-full bg-white/5 rounded overflow-hidden relative mt-4">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '88%' }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
          />
        </div>
        <p className="mt-4 text-purple-400">Status: Nodes synchronized across 14 clusters</p>
      </div>
    )
  },
  {
    id: 'cli',
    label: 'Nexus CLI',
    icon: <Terminal className="w-4 h-4" />,
    title: 'Developer Experience',
    desc: 'The only interface you need. Deploy to staging or production with intuitive commands.',
    content: (
      <div className="bg-[#050505] p-6 rounded-xl font-mono text-sm border border-white/5">
        <div className="flex gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        <p className="text-white/40">$ nexus deploy --env production</p>
        <p className="text-green-400">✔ Bundling assets...</p>
        <p className="text-green-400">✔ Uploading to edge...</p>
        <p className="text-green-400">✔ Verifying TLS...</p>
        <p className="text-cyan-400 mt-2">✨ Deployment live at https://app.nexus.io [2.4s]</p>
        <div className="mt-4 animate-pulse">_</div>
      </div>
    )
  }
];

const InteractiveFeatures: React.FC = () => {
  const [activeTab, setActiveTab] = useState(FEATURES[0].id);
  const current = FEATURES.find(f => f.id === activeTab)!;

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 font-display">Command your <br/><span className="text-gradient">entire empire.</span></h2>
            
            <div className="space-y-4 mb-8">
              {FEATURES.map((feat) => (
                <button
                  key={feat.id}
                  onClick={() => setActiveTab(feat.id)}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl transition-all border text-left ${activeTab === feat.id ? 'bg-white/5 border-white/20 shadow-lg' : 'border-transparent text-white/40 hover:text-white hover:bg-white/5'}`}
                >
                  <div className={`p-2 rounded-lg ${activeTab === feat.id ? 'bg-cyan-500 text-black' : 'bg-white/10'}`}>
                    {feat.icon}
                  </div>
                  <span className="font-bold text-sm tracking-wide">{feat.label}</span>
                </button>
              ))}
            </div>

            <div className="p-6 glass-panel rounded-2xl border-white/10">
              <h3 className="text-lg font-bold mb-2">{current.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{current.desc}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative glass-panel rounded-[2.5rem] p-4 md:p-8 min-h-[400px] flex items-center justify-center border-white/10 overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500"></div>
               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="w-full"
                  >
                    {current.content}
                  </motion.div>
               </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFeatures;
