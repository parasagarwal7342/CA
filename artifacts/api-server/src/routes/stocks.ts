import { Router } from "express";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/stocks/market", requireAuth, async (req, res) => {
  res.json(getMockStocks());
});

router.get("/stocks/chart/:symbol", requireAuth, async (req, res) => {
  const symbol = req.params.symbol as string;
  res.json(generateChart(symbol));
});

function getMockStocks() {
  return [
    { symbol: "RELIANCE", name: "Reliance Industries Ltd", price: 2847.50, change: 34.25, changePercent: 1.22, volume: "8.2M", marketCap: "19.3T", high52w: 3217.00, low52w: 2220.30, sector: "Energy" },
    { symbol: "TCS", name: "Tata Consultancy Services", price: 4125.80, change: -18.60, changePercent: -0.45, volume: "3.1M", marketCap: "15.0T", high52w: 4589.00, low52w: 3580.00, sector: "Technology" },
    { symbol: "HDFCBANK", name: "HDFC Bank Ltd", price: 1789.25, change: 22.40, changePercent: 1.27, volume: "12.5M", marketCap: "13.5T", high52w: 1880.00, low52w: 1363.55, sector: "Banking" },
    { symbol: "INFY", name: "Infosys Ltd", price: 1892.45, change: -8.30, changePercent: -0.44, volume: "5.7M", marketCap: "7.9T", high52w: 2060.00, low52w: 1358.35, sector: "Technology" },
    { symbol: "ICICIBANK", name: "ICICI Bank Ltd", price: 1321.70, change: 15.80, changePercent: 1.21, volume: "9.8M", marketCap: "9.3T", high52w: 1361.80, low52w: 982.20, sector: "Banking" },
    { symbol: "WIPRO", name: "Wipro Ltd", price: 307.85, change: -2.45, changePercent: -0.79, volume: "4.2M", marketCap: "1.7T", high52w: 322.60, low52w: 208.45, sector: "Technology" },
    { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", price: 1678.90, change: 28.15, changePercent: 1.70, volume: "6.1M", marketCap: "9.4T", high52w: 1779.00, low52w: 1055.00, sector: "Telecom" },
    { symbol: "SBIN", name: "State Bank of India", price: 872.35, change: 11.20, changePercent: 1.30, volume: "15.3M", marketCap: "7.8T", high52w: 912.00, low52w: 543.15, sector: "Banking" },
  ];
}

function generateChart(symbol: string) {
  const points = [];
  let price = getMockStocks().find(s => s.symbol === symbol)?.price ?? 1000;
  const now = Date.now();
  for (let i = 30; i >= 0; i--) {
    const change = (Math.random() - 0.5) * price * 0.02;
    price = Math.max(price * 0.5, price + change);
    const open = price;
    const close = price + (Math.random() - 0.5) * price * 0.01;
    const high = Math.max(open, close) * (1 + Math.random() * 0.005);
    const low = Math.min(open, close) * (1 - Math.random() * 0.005);
    points.push({
      time: new Date(now - i * 86400000).toISOString().split("T")[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume: Math.floor(Math.random() * 5000000 + 1000000),
    });
  }
  return points;
}

export default router;
