
import React from 'react';
import { Cpu, ShieldCheck, Zap, Activity, Layers, Globe } from 'lucide-react';
import { Benefit, Step } from './types';

export const BENEFITS: Benefit[] = [
  {
    title: "Edge Optimization",
    description: "Sub-50ms latency globally through our distributed neural backbone.",
    icon: <Zap className="w-6 h-6 text-cyan-400" />
  },
  {
    title: "Quantum Security",
    description: "Post-quantum encryption standards baked into every transaction Layer.",
    icon: <ShieldCheck className="w-6 h-6 text-purple-400" />
  },
  {
    title: "Neural Engine",
    description: "Self-healing architecture that predicts scaling needs before they happen.",
    icon: <Cpu className="w-6 h-6 text-indigo-400" />
  },
  {
    title: "Unified Registry",
    description: "Real-time state synchronization across all connected nodes instantly.",
    icon: <Layers className="w-6 h-6 text-pink-400" />
  }
];

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Neural Integration",
    description: "Connect your existing infrastructure via our cognitive adapter API."
  },
  {
    number: "02",
    title: "Autonomous Mapping",
    description: "Our AI maps your data flows and identifies bottlenecks in real-time."
  },
  {
    number: "03",
    title: "Exponential Scale",
    description: "Watch your operations scale horizontally without infrastructure management."
  }
];

export const TECH_STATS = [
  { name: 'Jan', performance: 85, uptime: 99.9 },
  { name: 'Feb', performance: 88, uptime: 99.8 },
  { name: 'Mar', performance: 92, uptime: 100 },
  { name: 'Apr', performance: 90, uptime: 99.9 },
  { name: 'May', performance: 95, uptime: 100 },
  { name: 'Jun', performance: 98, uptime: 100 },
];
