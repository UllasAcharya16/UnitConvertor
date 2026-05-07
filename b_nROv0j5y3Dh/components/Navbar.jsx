'use client';

import { Zap } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
        <Zap className="text-blue-400 w-8 h-8" />
        <h1 className="text-2xl font-bold text-white">Unit Converter</h1>
      </div>
    </nav>
  );
}
