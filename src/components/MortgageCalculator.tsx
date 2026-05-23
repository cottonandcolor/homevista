"use client";

import { useState, useEffect } from "react";
import { Calculator } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface MortgageCalculatorProps {
  defaultPrice: number;
}

export default function MortgageCalculator({ defaultPrice }: MortgageCalculatorProps) {
  const [price, setPrice] = useState(defaultPrice);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    const principal = price * (1 - downPct / 100);
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) {
      setMonthly(principal / n);
    } else {
      const m = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setMonthly(isNaN(m) || !isFinite(m) ? 0 : m);
    }
  }, [price, downPct, rate, years]);

  return (
    <div className="bg-blue-50 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-gray-800">Mortgage Calculator</h3>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <label className="text-gray-600">Home Price</label>
            <span className="font-medium text-gray-800">{formatPrice(price)}</span>
          </div>
          <input
            type="range"
            min={50000}
            max={5000000}
            step={10000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <label className="text-gray-600">Down Payment</label>
            <span className="font-medium text-gray-800">{downPct}% ({formatPrice(price * downPct / 100)})</span>
          </div>
          <input
            type="range"
            min={3}
            max={50}
            step={1}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Interest Rate (%)</label>
            <input
              type="number"
              step="0.1"
              min={0}
              max={20}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Loan Term</label>
            <select
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value={10}>10 years</option>
              <option value={15}>15 years</option>
              <option value={20}>20 years</option>
              <option value={30}>30 years</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-5 bg-white rounded-xl p-4 text-center">
        <p className="text-xs text-gray-500 mb-1">Estimated Monthly Payment</p>
        <p className="text-3xl font-bold text-blue-600">{formatPrice(monthly)}</p>
        <p className="text-xs text-gray-400 mt-1">Principal & Interest only</p>
      </div>
    </div>
  );
}
