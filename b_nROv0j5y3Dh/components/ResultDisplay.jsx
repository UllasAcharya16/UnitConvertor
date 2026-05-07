'use client';

import { CheckCircle, Copy } from 'lucide-react';
import { useState } from 'react';

export default function ResultDisplay({ value, fromUnit, toUnit, result }) {
  const [copied, setCopied] = useState(false);

  const handleCopyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resultText = `${value} ${fromUnit} = ${result} ${toUnit}`;

  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 rounded-lg">
      <div className="flex items-start gap-3">
        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-bold text-green-900 text-lg mb-3">Conversion Result</h3>
          <div className="bg-white p-4 rounded-lg border border-green-200 mb-4">
            <p className="text-slate-900 text-lg font-semibold">
              <span className="text-blue-600">{value}</span>
              <span className="text-slate-500 mx-2">{fromUnit}</span>
              <span className="text-slate-400">=</span>
              <span className="text-emerald-600 mx-2">{result}</span>
              <span className="text-slate-500">{toUnit}</span>
            </p>
          </div>
          <button
            onClick={handleCopyResult}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 text-sm"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy Result'}
          </button>
        </div>
      </div>
    </div>
  );
}
