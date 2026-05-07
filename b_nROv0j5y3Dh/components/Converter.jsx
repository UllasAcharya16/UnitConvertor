'use client';

import { useState, useEffect } from 'react';
import { ArrowRightLeft, AlertCircle, CheckCircle } from 'lucide-react';

const CATEGORIES = ['Length', 'Weight', 'Volume', 'Temperature', 'Area', 'Speed', 'Energy', 'Pressure', 'Time'];

export default function Converter() {
  const [conversions, setConversions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Length');
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [fromUnits, setFromUnits] = useState([]);
  const [toUnits, setToUnits] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load conversions data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/conversions.json');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setConversions(data);
        setIsLoading(false);
      } catch (err) {
        console.error('[v0] Error loading conversions:', err);
        setError('Failed to load conversion data');
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Update from units when category changes
  useEffect(() => {
    if (conversions.length === 0) return;
    
    const unitsForCategory = [...new Set(
      conversions
        .filter(c => c.category === selectedCategory)
        .map(c => c.from)
    )].sort();
    
    setFromUnits(unitsForCategory);
    
    if (unitsForCategory.length > 0) {
      setFromUnit(unitsForCategory[0]);
    } else {
      setFromUnit('');
    }
    
    setToUnits([]);
    setToUnit('');
    setResult(null);
  }, [selectedCategory, conversions]);

  // Update to units when from unit changes
  useEffect(() => {
    if (!fromUnit || conversions.length === 0) return;
    
    const toUnitsForFromUnit = [...new Set(
      conversions
        .filter(c => c.category === selectedCategory && c.from === fromUnit)
        .map(c => c.to)
    )].sort();
    
    setToUnits(toUnitsForFromUnit);
    
    if (toUnitsForFromUnit.length > 0) {
      setToUnit(toUnitsForFromUnit[0]);
    } else {
      setToUnit('');
    }
    
    setResult(null);
  }, [fromUnit, selectedCategory, conversions]);

  const handleConvert = () => {
    setError('');
    setResult(null);
    
    if (!inputValue.trim()) {
      setError('Please enter a value');
      return;
    }
    
    const numValue = parseFloat(inputValue);
    if (isNaN(numValue)) {
      setError('Please enter a valid number');
      return;
    }
    
    if (numValue < 0) {
      setError('Please enter a positive number');
      return;
    }
    
    if (!fromUnit || !toUnit) {
      setError('Please select both units');
      return;
    }
    
    const conversionRecord = conversions.find(
      c => c.category === selectedCategory && c.from === fromUnit && c.to === toUnit
    );
    
    if (!conversionRecord) {
      setError('Conversion not found');
      return;
    }
    
    const convertedValue = (numValue * conversionRecord.factor).toFixed(6);
    setResult({
      input: inputValue,
      output: convertedValue,
      fromUnit,
      toUnit
    });
  };

  const handleSwap = () => {
    if (toUnit && fromUnits.includes(toUnit)) {
      setFromUnit(toUnit);
      setToUnit(fromUnit);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleConvert();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <p className="text-slate-600 font-medium">Loading conversion data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          
          {/* Category Dropdown */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Select Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white text-slate-900 font-medium text-base cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Input Value */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Enter Value
            </label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a number..."
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white text-slate-900 placeholder-slate-400"
            />
          </div>

          {/* From Unit */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              From Unit
            </label>
            {fromUnits.length === 0 ? (
              <div className="p-3 bg-slate-100 text-slate-600 rounded-lg text-center text-sm">
                Select a category first
              </div>
            ) : (
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white text-slate-900 font-medium cursor-pointer"
              >
                {fromUnits.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Swap Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleSwap}
              className="flex items-center gap-2 px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-lg transition-colors"
            >
              <ArrowRightLeft size={20} />
              Swap Units
            </button>
          </div>

          {/* To Unit */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              To Unit
            </label>
            {toUnits.length === 0 ? (
              <div className="p-3 bg-slate-100 text-slate-600 rounded-lg text-center text-sm">
                Select a "From Unit" first
              </div>
            ) : (
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white text-slate-900 font-medium cursor-pointer"
              >
                {toUnits.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Convert Button */}
          <button
            onClick={handleConvert}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors mb-8"
          >
            Convert
          </button>

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border-2 border-red-300 rounded-lg flex items-start gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="text-red-700 font-medium">{error}</div>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="p-6 bg-green-50 border-2 border-green-300 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={24} />
                <div>
                  <h3 className="text-lg font-bold text-green-900 mb-2">Conversion Result</h3>
                  <p className="text-2xl font-bold text-green-700 mb-1">
                    {result.input} {result.fromUnit} = {result.output} {result.toUnit}
                  </p>
                  <p className="text-sm text-green-600">
                    Click the button below to copy this result
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${result.input} ${result.fromUnit} = ${result.output} ${result.toUnit}`);
                  alert('Copied to clipboard!');
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Copy Result
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
