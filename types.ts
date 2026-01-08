
// Fix: Import React to resolve the missing 'React' namespace error for React.ReactNode
import React from 'react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'performance' | 'security' | 'intelligence';
}

export interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}
