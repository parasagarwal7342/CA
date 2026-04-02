import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";

export default function Stocks() {
  const stocks = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2345.60, change: 12.40, changePercent: 0.53 },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3456.70, change: -45.20, changePercent: -1.29 },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1530.25, change: 8.90, changePercent: 0.58 },
    { symbol: 'INFY', name: 'Infosys', price: 1450.80, change: 25.40, changePercent: 1.78 },
  ];

  return (
    <PortalLayout>
      <div className="dark bg-[#0a0a0a] text-white min-h-[calc(100vh-8rem)] p-6 rounded-xl border border-gray-800 font-mono">
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-emerald-400">SOVEREIGN TERMINAL</h1>
            <p className="text-gray-500 mt-1 text-sm">MARKET OVERVIEW</p>
          </div>
          <div className="text-right text-sm">
            <div>STATUS: <span className="text-emerald-500">CONNECTED</span></div>
            <div className="text-gray-500">LATENCY: 12ms</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stocks.map(stock => (
            <div key={stock.symbol} className="bg-gray-900 border border-gray-800 p-4 rounded hover:border-emerald-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold">{stock.symbol}</span>
                <span className={stock.change >= 0 ? "text-emerald-500" : "text-red-500"}>
                  {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
                </span>
              </div>
              <div className="text-2xl font-light tracking-wider mb-1">
                {stock.price.toFixed(2)}
              </div>
              <div className={`text-sm ${stock.change >= 0 ? "text-emerald-500/70" : "text-red-500/70"}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 border border-gray-800 rounded bg-gray-900 p-6 h-[400px] flex items-center justify-center">
          <span className="text-gray-600">CHART DATA INITIALIZING...</span>
        </div>
      </div>
    </PortalLayout>
  );
}